/**
 * Eggó is retired: this keeps the mail DNS and redirects eggo.is to einargudni.com (redirect/worker.ts).
 * Deploys to Cloudflare Workers: `bun run deploy` (stage `prod`) or
 * `bun alchemy deploy --stage <name>` for a throwaway copy.
 * Secrets are read from `.env` at deploy time. wrangler.jsonc still drives local dev and
 * `vite preview`; keep its compatibility date, flags and asset handling in step with this file.
 */
import * as Alchemy from "alchemy";
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Config from "effect/Config";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import { mailRecords } from "./infra/dns.ts";

export default Alchemy.Stack(
  "eggo",
  { providers: Cloudflare.providers(), state: Cloudflare.state() },
  Effect.gen(function* () {
    const { stage } = yield* Alchemy.Stack;
    // Optional: without both there are no inbox push alerts (inbox/worker.ts).
    const imapPassword = yield* Config.option(Config.Redacted("SPACEMAIL_PASSWORD"));
    const ntfyTopic = yield* Config.option(Config.Redacted("NTFY_TOPIC"));

    // Unused since the site was retired; kept so a deploy doesn't delete it.
    yield* Cloudflare.KV.Namespace("OrderCounts");

    const props = {
      main: "./redirect/worker.ts",
      compatibility: { date: "2026-10-01", flags: ["nodejs_compat"] },
      observability: { enabled: true },
    };

    // Other stages are throwaway copies on workers.dev with Alchemy's stage-suffixed name.
    if (stage !== "prod") {
      const site = yield* Cloudflare.Workers.Worker("Website", props);
      return { url: site.url };
    }

    const zone = yield* Cloudflare.Zone.Zone("Zone", { name: "eggo.is" });
    // Plain http:// answered 200; redirect it. HSTS (public/_headers) keeps browsers on https after that.
    yield* Cloudflare.Zone.Setting("AlwaysUseHttps", {
      zoneId: zone.zoneId,
      settingId: "always_use_https",
      value: "on",
    });
    for (const { id, ...record } of mailRecords) {
      yield* Cloudflare.DNS.Record(id, { zoneId: zone.zoneId, ttl: 1, proxied: false, ...record });
    }

    const site = yield* Cloudflare.Workers.Worker("Website", {
      ...props,
      name: "eggo",
      // Apex is canonical; www 301s to it. Alchemy manages the DNS records and certificates for both.
      domain: { name: "eggo.is", redirects: ["www.eggo.is"], zoneId: zone.zoneId },
    });

    // Reads the Spacemail inbox once a minute and pushes new mail to ntfy. Never sends or deletes mail.
    if (Option.isSome(imapPassword) && Option.isSome(ntfyTopic)) {
      yield* Cloudflare.Workers.Worker("Inbox", {
        name: "eggo-inbox",
        main: "./inbox/worker.ts",
        compatibility: props.compatibility,
        observability: { enabled: true },
        crons: ["*/10 * * * *"],
        env: {
          IMAP_HOST: "mail.spacemail.com",
          IMAP_USER: "eggo@eggo.is",
          IMAP_PASSWORD: imapPassword.value,
          NTFY_TOPIC: ntfyTopic.value,
        },
      });
    }

    return { url: site.url };
  }),
);

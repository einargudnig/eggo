/**
 * The site as Markdown, for agents and LLM crawlers. Built from the same dictionaries as the
 * pages, so `/index.md`, `/en.md` and `/llms.txt` never drift from what people see.
 */
import { getDict, type Lang } from "../i18n";
import { brand } from "./brand";
import { partIds, parts as partData } from "./parts";
import { isk, priceFrom } from "./pricing";
import { caseIds, cases, clientLabel, troubleIds, troubles } from "./work";

/** Pages people read: the homepage, the full work list and the AI check. Paths are the same in both languages, under `/en` for English. */
export type Page = "home" | "verk" | "ai";

export const pagePath = (lang: Lang, page: Page = "home") => {
  const prefix = lang === "is" ? "" : "/en";
  if (page === "home") return prefix || "/";
  return `${prefix}/${page}`;
};
export const pageUrl = (lang: Lang, page: Page = "home") => `${brand.url}${pagePath(lang, page)}`;
export const markdownUrl = (lang: Lang) => `${brand.url}${lang === "is" ? "/index.md" : "/en.md"}`;
export const apiUrl = `${brand.url}/api/work-order`;
export const mcpUrl = `${brand.url}/mcp`;

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");

export const siteMarkdown = (lang: Lang) => {
  const t = getDict(lang);
  const other: Lang = lang === "is" ? "en" : "is";

  const parts = partIds.map((id) => {
    const part = t.parts[id];
    const specs = part.specs.map((s) => `${s.term}: ${s.detail}`);
    return `### ${id} · ${part.name}\n\n${part.lead}\n\n${list(specs)}`;
  });

  const work = caseIds.map((id) => {
    const c = t.work.cases[id];
    const part = cases[id].part;
    return [
      `### ${c.name}`,
      "",
      list([
        `${t.work.cols.client}: ${clientLabel(id, t.work.engagements)}`,
        `${t.work.cols.part}: ${part} · ${t.parts[part].name}`,
        `${t.work.cols.stack}: ${c.stack}`,
        `${t.work.problem}: ${c.problem}`,
        `${t.work.built}: ${c.built}`,
        `${t.work.result}: ${t.work.gains[cases[id].gain]}. ${c.outcome} (${c.metric} ${c.metricNote})`,
        `${t.work.readMore}: ${cases[id].url}`,
      ]),
    ].join("\n");
  });

  const trouble = troubleIds.map((id) => {
    const row = t.trouble.rows[id];
    const part = troubles[id];
    return `${t.trouble.quote.open}${row.symptom}${t.trouble.quote.close} → ${row.fix} (${part} · ${t.parts[part].name})`;
  });

  const steps = t.steps.items.map((s, i) => `${i + 1}. **${s.title}** (${s.when}): ${s.body}`);
  const facts = t.about.facts.map((f) => `${f.term}: ${f.detail}`);

  return [
    `# ${t.meta.title}`,
    "",
    `> ${t.meta.description}`,
    "",
    `${t.hero.sub} ${t.hero.lead}`,
    "",
    list([
      `${t.agent.statusLabel}: ${t.hero.status}`,
      `${t.agent.emailLabel}: ${brand.email}`,
      ...facts,
      `${t.agent.otherLang}: ${markdownUrl(other)}`,
    ]),
    "",
    `## ${t.sections.smidi}`,
    "",
    t.partsSection.title,
    "",
    t.partsSection.deal,
    "",
    parts.join("\n\n"),
    "",
    `## ${t.small.title}`,
    "",
    t.small.body,
    "",
    list(t.small.items),
    "",
    t.small.note,
    "",
    `## ${t.work.title}`,
    "",
    work.join("\n\n"),
    "",
    `## ${t.trouble.title}`,
    "",
    list(trouble),
    "",
    `## ${t.steps.title}`,
    "",
    steps.join("\n"),
    "",
    `## ${t.agent.aboutTitle}`,
    "",
    `${t.about.intro} ${t.about.aside}`,
    "",
    `## ${t.agent.contactTitle}`,
    "",
    list([
      `${t.agent.emailLabel}: ${brand.email}`,
      `${t.agent.formLabel}: ${pageUrl(lang)}#order`,
      `${t.agent.apiLabel}: \`POST ${apiUrl}\`. ${t.agent.apiBody}`,
      `${t.agent.mcpLabel}: \`${mcpUrl}\`. ${t.agent.mcpBody}`,
    ]),
    "",
    t.agent.consent,
    "",
  ].join("\n");
};

/** https://llmstxt.org: a short index pointing agents at the Markdown pages and the ways to act. */
export const llmsTxt = () => {
  const t = getDict("en");
  return [
    `# ${brand.name}`,
    "",
    `> ${t.meta.description} Run by ${brand.ownerFullName}.`,
    "",
    `${t.hero.sub} ${t.hero.lead}`,
    "",
    list([
      `${t.agent.statusLabel}: ${t.hero.status}`,
      `${t.agent.emailLabel}: ${brand.email}`,
      ...t.about.facts.map((f) => `${f.term}: ${f.detail}`),
      `Services (prices excl. VAT): ${partIds
        .map(
          (id) =>
            `${id} ${t.parts[id].name} (${partData[id].defined ? "from " : "mapping "}${isk("en", priceFrom[id])})`,
        )
        .join(", ")}`,
    ]),
    "",
    "## Pages",
    "",
    list([
      `[Eggó in English](${markdownUrl("en")}): services, recent work, process, contact`,
      `[Eggó á íslensku](${markdownUrl("is")}): the same content in Icelandic (the source language)`,
      `[Recent work](${pageUrl("en", "verk")}): every case in full, as HTML (the Markdown pages above carry the same text)`,
      `[Can AI help?](${pageUrl("en", "ai")}): five questions for a person to answer about their own work, with a verdict in the browser`,
    ]),
    "",
    "## Acting for a person",
    "",
    list([
      `[Work order API](${apiUrl}): \`POST\` JSON \`{ "name", "email", "message", "parts"?, "lang"? }\`. Returns \`{ "ticket" }\`.`,
      `[MCP server](${mcpUrl}): Streamable HTTP, no auth. Tools: \`get_studio_info\`, \`send_work_order\`.`,
    ]),
    "",
    t.agent.consent,
    "",
    "## Optional",
    "",
    list([`[Full text, both languages](${brand.url}/llms-full.txt)`, `[Sitemap](${brand.url}/sitemap.xml)`]),
    "",
  ].join("\n");
};

/** schema.org graph for search engines and agents: the studio, its owner, the site and the five services. */
export const structuredData = (lang: Lang) => {
  const t = getDict(lang);
  const studio = `${brand.url}/#studio`;
  const owner = `${brand.url}/#owner`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": studio,
        name: brand.name,
        url: pageUrl(lang),
        description: t.meta.description,
        slogan: `${t.hero.titleStart}${t.hero.titleEm}`,
        email: brand.email,
        image: `${brand.url}/og-${lang}.png`,
        logo: `${brand.url}/logo-social.png`,
        founder: { "@id": owner },
        address: { "@type": "PostalAddress", addressLocality: "Reykjavík", addressCountry: "IS" },
        areaServed: [{ "@type": "Country", name: "Iceland" }, "Worldwide"],
        knowsLanguage: ["is", "en"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.sections.smidi,
          itemListElement: partIds.map((id) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: t.parts[id].name, description: t.parts[id].lead },
            // Defined parts are starting prices; 05 is the fixed price of the mapping week.
            priceSpecification: {
              "@type": "PriceSpecification",
              [partData[id].defined ? "minPrice" : "price"]: priceFrom[id],
              priceCurrency: "ISK",
              valueAddedTaxIncluded: false,
            },
          })),
        },
        potentialAction: {
          "@type": "CommunicateAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: apiUrl,
            httpMethod: "POST",
            contentType: "application/json",
          },
        },
      },
      {
        "@type": "Person",
        "@id": owner,
        name: brand.ownerFullName,
        url: brand.ownerSite,
        sameAs: [brand.ownerSite, brand.github],
        worksFor: { "@id": studio },
      },
      {
        "@type": "WebSite",
        "@id": `${brand.url}/#website`,
        url: `${brand.url}/`,
        name: brand.name,
        inLanguage: ["is", "en"],
        publisher: { "@id": studio },
      },
    ],
  };
};

export const llmsFullTxt = () => `${siteMarkdown("en")}\n---\n\n${siteMarkdown("is")}`;

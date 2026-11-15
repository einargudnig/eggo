import type { PartId } from "./parts";

/**
 * Starting prices in ISK, shown on each part and in llms.txt/MCP via the dictionaries.
 * Starting points, not a rate card: every project gets its own fixed price, and these are negotiable.
 * 05 is the price of the mapping week itself.
 */
export const priceFrom = {
  "01": 89_900,
  "02": 99_900,
  "03": 99_900,
  "04": 99_900,
  "05": 99_900,
} as const satisfies Record<PartId, number>;

/** Optional monthly fee for hosting, fixes and small changes after handover. */
export const monthlyFee = 30_000;

/**
 * `200.000 kr.` in Icelandic, `ISK 200,000` in English (docs/DESIGN-SYSTEM.md, number formats).
 * Icelandic grouping comes from `de-DE` (same `.` separator): the prerender runs in workerd, whose ICU
 * has no `is` locale and silently falls back to `200,000`.
 */
export const isk = (lang: "is" | "en", amount: number) =>
  lang === "is"
    ? `${new Intl.NumberFormat("de-DE").format(amount)} kr.`
    : `ISK ${new Intl.NumberFormat("en-US").format(amount)}`;

/** `99.900–149.900 kr.` / `ISK 99,900–149,900`: one currency mark for the whole range. */
export const iskRange = (lang: "is" | "en", low: number, high: number) =>
  lang === "is"
    ? `${new Intl.NumberFormat("de-DE").format(low)}–${isk("is", high)}`
    : `${isk("en", low)}–${new Intl.NumberFormat("en-US").format(high)}`;

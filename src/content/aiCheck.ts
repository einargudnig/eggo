import type { PartId } from "./parts";
import { priceFrom } from "./pricing";

/**
 * The AI check on `/ai`: a few multiple-choice questions, answered in the browser, that end in an honest verdict.
 * Copy lives in the dictionaries under `aiCheck`; every record here is keyed so a new question or option is a type error where copy is missing.
 */
export const questionIds = ["task", "often", "input", "rules", "stakes"] as const;
export type QuestionId = (typeof questionIds)[number];

export const options = {
  /** What eats the time. */
  task: ["documents", "inquiries", "copying", "reports", "unsure"],
  /** How often it comes round. */
  often: ["daily", "weekly", "monthly", "rarely"],
  /** What shape the work arrives in. */
  input: ["freeText", "sheets", "systems", "scattered"],
  /** Whether fixed rules decide the right answer. */
  rules: ["fixed", "judgement", "everyCase"],
  /** What a mistake costs. */
  stakes: ["low", "reviewed", "serious"],
} as const satisfies Record<QuestionId, readonly string[]>;

export type OptionId<Q extends QuestionId> = (typeof options)[Q][number];
export type Answers = { [Q in QuestionId]: OptionId<Q> };

export const verdictIds = ["agent", "connect", "system", "map", "small"] as const;
export type VerdictId = (typeof verdictIds)[number];

/** The part each verdict points at, pre-ticked in the work order. A small job has no part of its own. */
export const verdictPart = {
  agent: "03",
  connect: "04",
  system: "02",
  map: "05",
  small: null,
} as const satisfies Record<VerdictId, PartId | null>;

export const isComplete = (answers: Partial<Answers>): answers is Answers =>
  questionIds.every((q) => answers[q] !== undefined);

/**
 * Turns a full set of answers into one verdict. The site's promise applies: say so when AI is the wrong tool.
 *   agent   — unstructured input, judgement needed, mistakes catchable → an AI agent (03)
 *   connect — fixed rules moving data between systems → plain automation, no AI (04)
 *   system  — the work lives in spreadsheets → a proper system first (02)
 *   map     — unsure, or scattered with no clear shape → the mapping week (05)
 *   small   — rare work → a one- or two-day job, or not worth building
 */
export const verdictFor = (a: Answers): VerdictId => {
  if (a.often === "rarely") return "small";
  if (a.task === "unsure" || a.input === "scattered") return "map";
  if (a.input === "sheets") return "system";
  if (a.rules === "fixed") return "connect";
  // Every case different and mistakes are serious: find out what's safe to hand over before building anything.
  if (a.rules === "everyCase" && a.stakes === "serious") return "map";
  return "agent";
};

/** Answers that make a build bigger than the starting price: every case different, serious stakes, daily volume. */
const scope = (a: Answers) =>
  [a.rules === "everyCase", a.stakes === "serious", a.often === "daily"].filter(Boolean).length;

/** Up to the next `…9.900`, the way the starting prices are written. */
const roundPrice = (amount: number) => Math.ceil(amount / 10_000) * 10_000 - 100;

/**
 * A rough price for the verdict, before any conversation: the part's starting price up to 1.5–3× it as scope grows.
 * The mapping week is a fixed price; a small job is priced to its size, so it gets none here.
 */
export const priceFor = (a: Answers): readonly [number, number] | number | null => {
  const part = verdictPart[verdictFor(a)];
  if (!part) return null;
  const low = priceFrom[part];
  if (part === "05") return low;
  return [low, roundPrice(low * (1.5 + 0.5 * scope(a)))];
};

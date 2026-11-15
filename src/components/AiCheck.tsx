import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import {
  isComplete,
  options,
  priceFor,
  questionIds,
  verdictFor,
  verdictPart,
  type Answers,
  type OptionId,
  type QuestionId,
} from "../content/aiCheck";
import { partIds, type PartId } from "../content/parts";
import { isk, iskRange } from "../content/pricing";
import type { Lang } from "../i18n";
import { media } from "../design/media.stylex";
import { ui } from "../design/primitives";
import { colors, space, type } from "../design/tokens.stylex";
import type { Dict } from "../i18n/is";
import { useLang } from "../i18n/useLang";
import { Button } from "./Button";
import { WorkOrder, fieldIds } from "./WorkOrder";

const toggle = <T,>(list: readonly T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

/** The estimate as two lines: how long, and roughly what it costs. Shown in the verdict card and sent with the work order. */
const estimateFor = (t: Dict, lang: Lang, answers: Answers) => {
  const verdict = verdictFor(answers);
  const part = verdictPart[verdict];
  const price = priceFor(answers);
  return {
    verdict,
    time: part ? t.parts[part].time : t.aiCheck.estimate.smallTime,
    price:
      price === null
        ? t.small.note
        : typeof price === "number"
          ? isk(lang, price)
          : iskRange(lang, price[0], price[1]),
  };
};

/** "Get a fixed price": scroll to the work order and put the cursor in the first field (ACCESSIBILITY.md: focus follows). */
const onSend = () => {
  const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("samband")?.scrollIntoView({ behavior: instant ? "auto" : "smooth" });
  document.getElementById(fieldIds.name)?.focus({ preventScroll: true });
};

/** The answers and the estimate as plain text for the work order, in the visitor's language. */
const summarize = (t: Dict, lang: Lang, answers: Answers) => {
  const c = t.aiCheck;
  const estimate = estimateFor(t, lang, answers);
  const lines = questionIds.map((q) => {
    const question = c.questions[q];
    const label = (question.options as Record<string, string>)[answers[q]];
    return `- ${question.legend} ${label}`;
  });
  return [
    c.summary,
    `${c.resultTitle}: ${c.verdicts[estimate.verdict].title}`,
    `${c.estimate.time}: ${estimate.time} · ${c.estimate.price}: ${estimate.price}`,
    "",
    ...lines,
    "",
    c.note,
    "",
  ].join("\n");
};

/** `/ai`: five questions on the left, the verdict beside them, then the work order with the answers filled in. */
export function AiCheck() {
  const { lang, t } = useLang();
  const [answers, setAnswers] = useState<Partial<Answers>>({});
  const [chosen, setChosen] = useState<readonly PartId[]>([]);
  const complete = isComplete(answers);
  const estimate = complete ? estimateFor(t, lang, answers) : null;
  const answered = questionIds.filter((q) => answers[q] !== undefined).length;

  const onAnswer = <Q extends QuestionId>(q: Q, option: OptionId<Q>) => {
    const next = { ...answers, [q]: option };
    setAnswers(next);
    if (!isComplete(next)) return;
    const part = verdictPart[verdictFor(next)];
    setChosen(part ? [part] : []);
  };

  return (
    <>
      <div {...stylex.props(ui.wrap, styles.page)}>
        <header {...stylex.props(styles.head)}>
          <h1 {...stylex.props(styles.title)}>{t.aiCheck.title}</h1>
          <p {...stylex.props(ui.headBody, styles.intro)}>{t.aiCheck.intro}</p>
        </header>

        <div {...stylex.props(styles.grid)}>
          <form
            aria-label={t.aiCheck.form}
            onSubmit={(e) => e.preventDefault()}
            {...stylex.props(styles.form)}
          >
            {questionIds.map((q, i) => (
              <Question key={q} id={q} index={i} picked={answers[q]} onPick={(o) => onAnswer(q, o)} />
            ))}
          </form>

          <aside
            aria-labelledby="h-verdict"
            {...stylex.props(ui.card, styles.result, !estimate && styles.sticky)}
          >
            <h2 id="h-verdict" {...stylex.props(ui.label)}>
              {t.aiCheck.resultTitle}
            </h2>
            <div aria-live="polite" {...stylex.props(styles.live)}>
              {estimate ? (
                <>
                  <p {...stylex.props(styles.verdict)}>{t.aiCheck.verdicts[estimate.verdict].title}</p>
                  <p {...stylex.props(styles.body)}>{t.aiCheck.verdicts[estimate.verdict].body}</p>
                </>
              ) : (
                <>
                  <p {...stylex.props(styles.progress, ui.tabular)}>
                    {`${answered} ${t.aiCheck.of} ${questionIds.length} ${t.aiCheck.answered}`}
                  </p>
                  <p {...stylex.props(styles.body)}>{t.aiCheck.resultEmpty}</p>
                </>
              )}
            </div>
            {estimate && complete && (
              <>
                <div {...stylex.props(styles.block)}>
                  <h3 {...stylex.props(ui.label)}>{t.aiCheck.estimate.outcome}</h3>
                  <p {...stylex.props(styles.outcome)}>{t.aiCheck.outcomes[answers.task]}</p>
                </div>
                <div {...stylex.props(styles.block)}>
                  <h3 {...stylex.props(ui.label)}>{t.aiCheck.estimate.how}</h3>
                  <ol {...stylex.props(styles.steps)}>
                    {t.aiCheck.steps[estimate.verdict].map((step, i) => (
                      <li key={step} {...stylex.props(styles.step)}>
                        <span aria-hidden="true" {...stylex.props(styles.stepNumber, ui.tabular)}>
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <dl {...stylex.props(styles.facts)}>
                  <dt {...stylex.props(ui.label)}>{t.aiCheck.estimate.time}</dt>
                  <dd {...stylex.props(styles.fact, ui.tabular)}>{estimate.time}</dd>
                  <dt {...stylex.props(ui.label)}>{t.aiCheck.estimate.price}</dt>
                  <dd {...stylex.props(styles.fact, ui.tabular)}>{estimate.price}</dd>
                </dl>
                <p {...stylex.props(ui.label)}>{t.trip.priceNote}</p>
                <Button type="button" stretchOnPhone onClick={onSend}>
                  {t.trip.send}
                </Button>
              </>
            )}
          </aside>
        </div>
      </div>

      <WorkOrder
        chosen={chosen}
        onToggle={(id) => setChosen(partIds.filter((x) => toggle(chosen, id).includes(x)))}
        defaultMessage={complete ? summarize(t, lang, answers) : undefined}
      />
    </>
  );
}

type QuestionProps<Q extends QuestionId> = {
  id: Q;
  index: number;
  picked: OptionId<Q> | undefined;
  onPick: (option: OptionId<Q>) => void;
};

/** One question: a fieldset of radio pills. Native radios, so arrow keys move between options. */
function Question<Q extends QuestionId>({ id, index, picked, onPick }: QuestionProps<Q>) {
  const { t } = useLang();
  const copy = t.aiCheck.questions[id];
  const labels = copy.options as Record<string, string>;
  const choices: readonly OptionId<Q>[] = options[id];
  return (
    <fieldset {...stylex.props(styles.fieldset)}>
      <legend {...stylex.props(styles.legend)}>
        <span aria-hidden="true" {...stylex.props(styles.number, ui.tabular)}>
          {String(index + 1).padStart(2, "0")}
        </span>
        {copy.legend}
      </legend>
      <div {...stylex.props(styles.choices)}>
        {choices.map((option) => (
          <label key={option} {...stylex.props(styles.choice)}>
            <input
              type="radio"
              name={id}
              value={option}
              checked={picked === option}
              onChange={() => onPick(option)}
              {...stylex.props(styles.choiceInput, stylex.defaultMarker())}
            />
            <span {...stylex.props(styles.choiceLabel)}>{labels[option]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const styles = stylex.create({
  page: {
    paddingTop: { default: space.s9, [media.phone]: space.s7 },
    paddingBottom: { default: space.s8, [media.phone]: space.s7 },
  },
  head: {
    display: "grid",
    gap: space.s3,
    maxWidth: "40em",
    marginBottom: { default: space.s8, [media.phone]: space.s6 },
  },
  title: {
    margin: 0,
    fontSize: type.display,
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: type.trackDisplay,
    textWrap: "balance",
  },
  intro: { fontSize: type.lead },
  grid: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1.4fr) minmax(0, 1fr)", [media.tablet]: "minmax(0, 1fr)" },
    gap: { default: space.s8, [media.tablet]: space.s6 },
    alignItems: "start",
  },
  form: { display: "grid", gap: space.s7 },
  fieldset: { borderWidth: 0, margin: 0, padding: 0, minWidth: 0 },
  legend: {
    display: "flex",
    alignItems: "baseline",
    gap: space.s3,
    padding: 0,
    fontSize: type.h3,
    fontWeight: 600,
    lineHeight: 1.25,
    letterSpacing: type.trackHead,
  },
  number: { fontSize: type.small, fontWeight: 500, color: colors.muted },
  choices: { display: "flex", flexWrap: "wrap", gap: space.s2, marginTop: space.s4 },
  choice: { position: "relative", cursor: "pointer" },
  choiceInput: { position: "absolute", inset: 0, margin: 0, opacity: 0, cursor: "pointer" },
  choiceLabel: {
    display: "inline-block",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: { default: colors.control, [stylex.when.siblingBefore(":checked")]: colors.accent },
    borderRadius: "999px",
    paddingBlock: space.s2,
    paddingInline: space.s4,
    fontSize: type.small,
    fontWeight: 500,
    lineHeight: 1.3,
    backgroundColor: { default: colors.page, [stylex.when.siblingBefore(":checked")]: colors.accent },
    color: { default: colors.ink, [stylex.when.siblingBefore(":checked")]: colors.accentInk },
    // Forced colours drop the fill, so a picked option also gets underlined.
    textDecorationLine: {
      default: "none",
      [stylex.when.siblingBefore(":checked")]: { default: "none", [media.forcedColors]: "underline" },
    },
    outline: { default: "none", [stylex.when.siblingBefore(":focus-visible")]: `2px solid ${colors.accent}` },
    outlineOffset: "2px",
  },
  // Sticky only while it's short: the full estimate can be taller than a laptop screen.
  sticky: { position: { default: "sticky", [media.tablet]: "static" }, top: space.s5 },
  result: {
    display: "grid",
    gap: space.s5,
    justifyItems: "start",
    paddingBlock: { default: space.s6, [media.phone]: space.s5 },
    paddingInline: { default: space.s6, [media.phone]: space.s5 },
  },
  live: { display: "grid", gap: space.s3 },
  verdict: { margin: 0, fontSize: type.h2, fontWeight: 600, lineHeight: 1.1, letterSpacing: type.trackHead },
  progress: { margin: 0, fontSize: type.h3, fontWeight: 600 },
  body: { margin: 0, color: colors.muted, textWrap: "pretty" },
  block: { display: "grid", gap: space.s2 },
  outcome: { margin: 0, fontWeight: 600, textWrap: "pretty" },
  steps: { listStyle: "none", margin: 0, padding: 0, display: "grid", gap: space.s3 },
  step: { display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", gap: space.s3, textWrap: "pretty" },
  stepNumber: { fontSize: type.small, fontWeight: 600, color: colors.accent, lineHeight: 1.7 },
  facts: {
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr)",
    alignItems: "baseline",
    columnGap: space.s5,
    rowGap: space.s2,
    margin: 0,
  },
  fact: { margin: 0, fontSize: type.lead, fontWeight: 600 },
});

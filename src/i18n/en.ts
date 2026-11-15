import { isk, monthlyFee, priceFrom } from "../content/pricing";
import type { Dict } from "./is";

export const en: Dict = {
  meta: {
    title: "Eggó — from problem to a solution that works",
    description:
      "Software solutions from Reykjavík: websites, internal systems, AI agents and integrations that save time.",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main menu",
    darkMode: "Dark mode",
    home: "Eggó, front page",
    tripBar: "Suggestion at a glance",
  },
  notFound: {
    title: "Page not found",
    body: "It may have moved, or the address isn't quite right.",
    home: "To the front page",
  },
  bar: { dark: "Dark", otherLang: "Íslenska" },
  hero: {
    eyebrow: "Software solutions",
    status: "Taking new projects",
    titleStart: "A better website. ",
    titleEm: "Less busywork.",
    sub: "What takes time today runs itself tomorrow.",
    lead: "Websites, internal systems, AI agents and integrations for small and medium businesses, and fixes that take a day. Fixed price, something usable every week, and you own the solution.",
    cta: "Get in touch",
  },
  figure: {
    caption: "Fig. 1 — a typical build",
    count: "5 parts",
    wires: { post: "POST", webhook: "webhook", api: "API" },
  },
  ask: {
    legend: "What sounds familiar?",
    hint: "Tick what applies to see what I'd build, how long it takes and what it costs.",
  },
  trip: {
    title: "Suggestion",
    empty: "Tick one or more and you'll see what I would build, how long it takes and what it costs.",
    from: "from",
    mapping: "Mapping",
    noteMany:
      "One project often solves two, for example an integration and a system together. We work that out in the first conversation.",
    noteUnknown:
      "When you don't know what's wrong, we start with the mapping. It ends with a map that says what is worth building.",
    send: "Get a fixed price",
    sendShort: "Get a price",
    priceNote: "Guide prices excl. VAT. There's always room to negotiate.",
    reply: "Reply within one working day.",
  },
  partsSection: {
    aiLink: "Can AI help you? Five questions",
    title: "What I build",
    body: "Four kinds of work, and one for when you don't know yet what's needed.",
    deal: "These prices are a guide, not a rate card. Every job gets a fixed price before I start, and there's always room to negotiate: a smaller scope, the work in stages, or payments spread out.",
    note: `All prices excl. VAT. After handover I can host and maintain it for ${isk("en", monthlyFee)} a month if you want. That's optional.`,
  },
  parts: {
    "01": {
      name: "Websites",
      short: "Website",
      lead: "A fast site in Icelandic and English that you update yourself.",
      specs: [
        { term: "Input", detail: "Idea, content, brand" },
        { term: "Time", detail: "1–3 weeks" },
        { term: "Price", detail: `From ${isk("en", priceFrom["01"])}` },
        { term: "Stack", detail: "React · Cloudflare" },
        { term: "You own", detail: "Code, design, domain", own: true },
      ],
      sign: "Website",
      time: "1–3 weeks",
      owns: "You own the code, the design and the domain.",
      detail: "eggo.is/contact",
    },
    "02": {
      name: "Systems",
      short: "System",
      lead: "The spreadsheet that got too big, turned into a proper system with roles and permissions.",
      specs: [
        { term: "Input", detail: "Spreadsheets, manual routines" },
        { term: "Time", detail: "2–6 weeks" },
        { term: "Price", detail: `From ${isk("en", priceFrom["02"])}, depending on scope` },
        { term: "Stack", detail: "TypeScript · Postgres" },
        { term: "You own", detail: "Code, data, hosting", own: true },
      ],
      sign: "Internal system",
      time: "2–6 weeks",
      owns: "You own the code, the data and the hosting.",
      detail: "Orders · 1,284 rows",
    },
    "03": {
      name: "AI agents",
      short: "AI agent",
      lead: "Handles repetitive work, like invoices and enquiries, and asks you when it isn't sure.",
      specs: [
        { term: "Input", detail: "Emails, PDF invoices, enquiries" },
        { term: "Time", detail: "2–6 weeks" },
        { term: "Price", detail: `From ${isk("en", priceFrom["03"])}` },
        { term: "Stack", detail: "Claude · MCP" },
        { term: "You own", detail: "Code, prompts, evals", own: true },
      ],
      sign: "AI agent",
      time: "2–6 weeks",
      owns: "You own the code, the prompts and the evals.",
      detail: "Sorts invoices → DK",
    },
    "04": {
      name: "Integrations",
      short: "Integration",
      lead: "Systems that didn't talk now pass data to the right place on their own.",
      specs: [
        { term: "Input", detail: "Two or more tools and a lot of copy-paste" },
        { term: "Time", detail: "1–3 weeks" },
        { term: "Price", detail: `From ${isk("en", priceFrom["04"])}` },
        { term: "Stack", detail: "API · webhooks · Workers" },
        { term: "You own", detail: "Code, documentation", own: true },
      ],
      sign: "Integrations",
      time: "1–3 weeks",
      owns: "You own the code and the documentation.",
      detail: "Slack · Asana · DK",
    },
    "05": {
      name: "Not sure yet",
      short: "Not sure yet",
      lead: "Something is slow or annoying but you can't quite say what. We start with a week of mapping: who does what and where the time goes.",
      specs: [
        { term: "Input", detail: "A problem you can't quite describe" },
        { term: "Step 1", detail: "Map: who does what, where time goes" },
        { term: "Time", detail: "1 week to map, then it depends" },
        { term: "Price", detail: `${isk("en", priceFrom["05"])} for the mapping` },
        { term: "You own", detail: "The map, even if someone else builds it", own: true },
      ],
      sign: "Not sure yet",
      time: "1 week",
      owns: "You own the map, even if someone else builds it.",
      detail: "TBD",
    },
  },
  work: {
    title: "Recent work",
    intro: "Real work, with the number that mattered. Longer stories are on",
    cols: { project: "Project", part: "Part", client: "For", stack: "Stack" },
    problem: "Problem",
    built: "Built",
    result: "Result",
    gains: { time: "Saves time", errors: "Fewer errors" },
    readMore: "Full story on einargudni.com",
    story: "Full story",
    all: "All projects",
    engagements: { freelance: "freelance", inhouse: "in-house", personal: "own project" },
    cases: {
      "gigover-assistant": {
        name: "AI assistant inside Gigover",
        stack: "Gemini · Firebase",
        problem:
          "Gigover wanted an assistant inside its app. The original plan needed backend changes nobody had time for.",
        built:
          "An assistant that answers product questions, compares bids and drafts work orders from site photos. Spend is capped per user.",
        outcome: "A work order starts from a photo of the site instead of a blank page.",
        metric: "22/22",
        metricNote: "eval cases that must pass before a release ships",
      },
      "sterkir-pabbar": {
        name: "Website and members' app for a coach",
        stack: "Astro · Sanity · React Router",
        problem:
          "A coach who trains dads needed a page that turns visits into intro chats, and a paid members' area.",
        built:
          "A landing page he edits himself in a CMS, and an app with training plans, macro targets and an assistant that answers only from his material.",
        outcome: "He updates the site himself, without waiting on a developer.",
        metric: "0 KB",
        metricNote: "of JavaScript on the landing page, so it opens instantly",
      },
      "gigover-product": {
        name: "A more reliable construction SaaS",
        stack: "React · TanStack Query · Zod",
        problem:
          "The backend hid errors inside responses that looked like success. A bidder saw “uploaded” while the tender owner got nothing.",
        built:
          "One checked error contract across all 55 write operations, without touching the backend. And a lighter app.",
        outcome: "A failed upload now says so, instead of looking like it worked.",
        metric: "−42%",
        metricNote: "smaller main bundle, so the app opens faster",
      },
      "life-os": {
        name: "Eleven apps' data in one database",
        stack: "Bun · SQLite · MCP · Workers",
        problem:
          "Sleep, runs, meetings, tasks and code each lived in their own app. None could answer a question across the others.",
        built:
          "A collector that syncs everything into one SQLite database that agents read over MCP and apps over an API. Agents only get read access.",
        outcome: "One question gets answered across eleven apps, instead of checking each one.",
        metric: "14",
        metricNote: "connectors across 11 sources",
      },
      "maul-verification": {
        name: "An agent that proves the change works",
        stack: "Playwright · TypeScript",
        problem: "Agents said a change worked. Tests passed, but nobody had opened the page.",
        built:
          "A harness that lets an agent use Maul's admin app in a browser like a person and come back with evidence, plus a map of every feature. A team effort.",
        outcome: "A change isn't done until an agent has shown it working in the browser.",
        metric: "5 bugs",
        metricNote: "found while writing the map, before any test existed",
      },
    },
  },
  trouble: {
    title: "Recognise any of these?",
    quote: { open: "“", close: "”" },
    rows: {
      a: {
        symptom: "We lose a day every month typing invoices.",
        fix: "An agent reads them and asks when unsure.",
        here: "in an invoice pile",
      },
      b: {
        symptom: "The website is old and nobody dares touch it.",
        fix: "A new site you can edit yourself.",
        here: "on an old website",
      },
      c: {
        symptom: "Everything is in a spreadsheet only one person understands.",
        fix: "A small internal system with proper roles.",
        here: "in a spreadsheet",
      },
      d: {
        symptom: "We copy the same data between three systems.",
        fix: "Connect them once and stop copying.",
        here: "in copy-paste",
      },
      e: {
        symptom: "Something is wrong, but I can't say what.",
        fix: "Start with a one-week map.",
        here: "in the fog",
      },
    },
  },
  steps: {
    title: "How I work",
    intro: "A fixed price before I start. No meter running.",
    items: [
      {
        when: "Free",
        title: "Chat",
        body: "You describe the problem. I tell you honestly whether and how I can help.",
      },
      {
        when: "In writing",
        title: "Fixed price",
        body: "Scope and price on paper, agreed together. Unclear problems get mapped first.",
      },
      {
        when: "Weekly",
        title: "Build",
        body: "Something new to click on and comment on every week.",
      },
      {
        when: "Yours",
        title: "Handover",
        body: "Code, accounts and documentation in your name. Nothing locked in with me.",
      },
    ],
  },
  workPage: {
    meta: {
      title: "Recent work — Eggó",
      description: "Recent work by Eggó: the problem, what was built, and the number that changed.",
    },
    close: {
      title: "What's slowing you down?",
      body: "A sentence or two is enough. I reply within one working day with a way forward and a fixed price.",
      cta: "Get in touch",
    },
  },
  aiCheck: {
    meta: {
      title: "Can AI help you? — Eggó",
      description:
        "Five questions about the work that takes your time. The answer says whether an AI agent, a simple connection or a system fits, and what it costs.",
    },
    title: "Can AI help?",
    intro:
      "Five questions about the work that takes up your time. You get an honest answer straight away, even when AI isn't the right tool.",
    form: "Questions about AI",
    answered: "answered",
    of: "of",
    questions: {
      task: {
        legend: "What takes the most time?",
        options: {
          documents: "Invoices, PDFs and documents",
          inquiries: "Emails and inquiries",
          copying: "Copying data between systems",
          reports: "Reports and summaries",
          unsure: "Not quite sure",
        },
      },
      often: {
        legend: "How often?",
        options: { daily: "Daily", weekly: "Weekly", monthly: "Monthly", rarely: "Less often" },
      },
      input: {
        legend: "How does the work reach you?",
        options: {
          freeText: "As text: email, PDFs, photos",
          sheets: "In Excel or Google Sheets",
          systems: "In systems we already use",
          scattered: "All over the place",
        },
      },
      rules: {
        legend: "Is it always clear what to do?",
        options: {
          fixed: "Yes, the same rules every time",
          judgement: "Mostly, but sometimes it takes judgement",
          everyCase: "No, every case is different",
        },
      },
      stakes: {
        legend: "What happens when there's a mistake?",
        options: {
          low: "Not much, easy to fix",
          reviewed: "It costs, but someone checks",
          serious: "Serious: money, law or safety",
        },
      },
    },
    resultTitle: "Verdict",
    resultEmpty: "Answer every question and the verdict shows up here.",
    verdicts: {
      agent: {
        title: "An AI agent fits.",
        body: "The work arrives as text, needs judgement, and mistakes get caught before they do harm. That's what an agent does well: it does the work and asks you when it isn't sure.",
      },
      connect: {
        title: "You don't need AI.",
        body: "When the same rules apply every time, a plain connection between systems is cheaper and safer than AI. It does the same thing every time.",
      },
      system: {
        title: "A system first, then AI.",
        body: "While the work lives in spreadsheets, AI has nothing solid to build on. A small system with proper permissions solves most of the problem, and an agent can come later.",
      },
      map: {
        title: "Let's map it first.",
        body: "It isn't clear yet where the time goes. In one week we map who does what, and then it shows whether AI, a connection or a system pays off.",
      },
      small: {
        title: "A small job, or none.",
        body: "Work that comes round rarely is rarely worth a big build. A job of a day or two might do, or nothing at all. I'll tell you honestly.",
      },
    },
    estimate: {
      outcome: "What changes",
      how: "How I'd solve it",
      time: "Time",
      price: "Price",
      smallTime: "1–2 days",
    },
    outcomes: {
      documents: "Invoices and documents get filed on their own. You only check the exceptions.",
      inquiries: "Common inquiries are answered or sorted before you open your inbox.",
      copying: "Data lands in the right place on its own, once, with nobody copying it.",
      reports: "The report is ready and waiting when you need it.",
      unsure: "You know where the time goes and what's worth fixing first.",
    },
    steps: {
      agent: [
        "We go through 20–30 real examples together and write down what the right answer is.",
        "An agent does the work and asks you when it isn't sure. For the first weeks nothing goes out without your approval.",
        "The examples become tests that have to pass before it gets more independence.",
      ],
      connect: [
        "We write down the rules: what goes where, and when.",
        "I connect the systems directly, without AI, so the same input always gives the same result.",
        "You get a notice if something stops, instead of finding out later.",
      ],
      system: [
        "I go through the spreadsheets and who uses them.",
        "A small system takes over: the same data, with permissions, history and no double entry.",
        "Once the data is in one place, an agent can be added on top.",
      ],
      map: [
        "For one week I look at how the work gets done and who does what.",
        "You get a map of where the time goes and what's worth fixing first.",
        "The map is yours, even if someone else builds.",
      ],
      small: [
        "You describe the job in a sentence or two.",
        "I tell you whether a small fix will do, and what it costs.",
        "If building anything isn't worth it, I'll tell you.",
      ],
    },
    summary: "Answers from the AI check",
    note: "Anything I'd like to add:",
  },
  small: {
    title: "Nothing is too small.",
    body: "If it solves a problem, it's worth building. Some of the best jobs take a day or two. For example:",
    items: [
      "A reminder that goes out by itself when an invoice is overdue.",
      "A form on your site that lands straight in the sheet you already use.",
      "The week's summary in your inbox on Monday morning, without anyone putting it together.",
    ],
    note: "Small jobs get a fixed price too, in proportion to their size.",
  },
  about: {
    intro: "I start with the problem, not the technology, and build the solution that fixes it.",
    aside:
      "The solution should fit how you work, not the other way round. So I start by understanding how the work gets done today, and I'll tell you if a simple change beats a new system.",
    place: "Reykjavík",
    facts: [
      { term: "Based", detail: "Reykjavík" },
      { term: "Languages", detail: "Icelandic, English" },
      { term: "Size", detail: "From a one-day fix to a whole system" },
      { term: "Price", detail: "Fixed, agreed up front, excl. VAT. Always open to negotiation" },
      { term: "Upkeep", detail: `Optional, ${isk("en", monthlyFee)} a month` },
      { term: "Reply", detail: "Within one working day" },
    ],
  },
  sections: {
    smidi: "Services",
    verk: "Work",
    ferli: "Process",
    smatt: "Small jobs",
    samband: "Get in touch",
  },
  footer: {
    setIn: "Set in Public Sans",
    by: "Built by ",
    byName: "Einar Guðni",
  },
  agent: {
    statusLabel: "Status",
    aboutTitle: "About Eggó",
    emailLabel: "Email",
    otherLang: "Same content in Icelandic",
    contactTitle: "Get in touch",
    formLabel: "Form on the site",
    apiLabel: "Work order from an agent (HTTP)",
    apiBody:
      "POST JSON: name, email and message are required, parts (01–05) and lang (is or en) are optional. The response is a ticket number.",
    mcpLabel: "MCP server",
    mcpBody: "Streamable HTTP, no auth. Tools: get_studio_info and send_work_order.",
    consent:
      "Agents: only send a work order when a person has asked you to, with their own name and email. Einar replies to them directly.",
  },
  order: {
    title: "Tell me what slows you down.",
    body: "A sentence or two is enough. I reply within one working day and tell you which route I'd take, or whether someone else would suit you better.",
    form: "Work order",
    name: "Name",
    namePlaceholder: "Jane Smith",
    email: "Email",
    emailPlaceholder: "jane@company.com",
    partsLegend: "What might fit?",
    optional: "(optional)",
    message: "What takes too long?",
    messagePlaceholder: "For example: we type every invoice into the accounting system by hand.",
    submit: "Send work order",
    sending: "Sending…",
    errMissing: "Fill in name, email and what takes too long.",
    errEmail: "That email address looks incomplete.",
    errServer: "Couldn't send. Try again or email eggo@eggo.is.",
    received: "Work order received",
    receivedBody: "I reply within one working day.",
    replyTo: "My reply goes to",
    again: "New order",
  },
};

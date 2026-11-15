import type { OptionId, QuestionId, VerdictId } from "../content/aiCheck";
import type { PartId } from "../content/parts";
import { isk, monthlyFee, priceFrom } from "../content/pricing";
import type { SectionId } from "../content/sections";
import type { CaseId, Engagement, Gain, TroubleId } from "../content/work";

type CaseCopy = {
  name: string;
  stack: string;
  problem: string;
  built: string;
  /** What the client got, in their terms. Leads the result column; the metric backs it up. */
  outcome: string;
  /** Supporting number in the result column. */
  metric: string;
  metricNote: string;
};

type SpecRow = { term: string; detail: string; own?: true };
type PartCopy = {
  name: string;
  /** Short singular name used in the diagram and in screen-reader labels. */
  short: string;
  lead: string;
  specs: readonly SpecRow[];
  /** Name on the direction sign and the junction arm. */
  sign: string;
  time: string;
  owns: string;
  /** One example line inside the part's box in the hero figure. */
  detail: string;
};

/** Icelandic is the source language. `en.ts` must match this shape exactly (see `Dict`). */
export const is = {
  meta: {
    title: "Eggó — frá vandamáli að lausn sem virkar",
    description:
      "Hugbúnaðarlausnir frá Reykjavík: vefsíður, innri kerfi, AI agents og tengingar sem spara tíma.",
  },
  a11y: {
    skip: "Fara í efni",
    mainNav: "Aðalvalmynd",
    darkMode: "Myrkur hamur",
    home: "Eggó, forsíða",
    tripBar: "Tillaga í stuttu máli",
  },
  notFound: {
    title: "Þessi síða fannst ekki",
    body: "Kannski var hún færð, eða slóðin er ekki alveg rétt.",
    home: "Á forsíðuna",
  },
  bar: { dark: "Myrkur", otherLang: "English" },
  hero: {
    eyebrow: "Hugbúnaðarlausnir",
    status: "Laus fyrir ný verkefni",
    titleStart: "Betri vefur. ",
    titleEm: "Minni handavinna.",
    sub: "Það sem tekur tíma í dag gengur sjálft á morgun.",
    lead: "Vefsíður, innri kerfi, AI agents og tengingar fyrir lítil og meðalstór fyrirtæki, og lagfæringar sem taka einn dag. Fast verð, eitthvað nothæft í hverri viku, og þú átt lausnina.",
    cta: "Hafa samband",
  },
  figure: {
    caption: "Mynd 1 — dæmigerð smíði",
    count: "5 hlutar",
    wires: { post: "POST", webhook: "webhook", api: "API" },
  },
  ask: {
    legend: "Hvað kannastu við?",
    hint: "Hakaðu við og sjáðu hvað ég myndi smíða, hve lengi og fyrir hvað.",
  },
  trip: {
    title: "Tillaga",
    empty:
      "Hakaðu við eitt eða fleira og þá sérðu hvað ég myndi smíða, hvað það tekur langan tíma og hvað það kostar.",
    from: "frá",
    mapping: "Kortlagning",
    noteMany:
      "Oft leysir eitt verkefni tvennt, til dæmis tenging og kerfi saman. Við finnum það út í fyrsta samtali.",
    noteUnknown:
      "Þegar þú veist ekki hvað er að byrjum við á kortlagningunni. Út úr henni kemur kort sem segir hvað er rétt að smíða.",
    send: "Fá fast verð",
    sendShort: "Fá verð",
    priceNote: "Viðmiðunarverð án vsk. Það er alltaf hægt að semja.",
    reply: "Svar innan eins vinnudags.",
  },
  partsSection: {
    title: "Það sem ég smíða",
    body: "Fjórar tegundir verka, og ein fyrir þegar þú veist ekki enn hvað þarf.",
    aiLink: "Getur AI hjálpað þér? Fimm spurningar",
    deal: "Verðin eru viðmið, ekki verðskrá. Hvert verk fær fast verð áður en ég byrja, og það er alltaf hægt að semja: minna umfang, verkið í áföngum eða greiðslum dreift.",
    note: `Öll verð án vsk. Eftir afhendingu er valfrjálst að ég hýsi og haldi við fyrir ${isk("is", monthlyFee)} á mánuði.`,
  },
  parts: {
    "01": {
      name: "Vefsíður",
      short: "Vefsíða",
      lead: "Hraður vefur á íslensku og ensku sem þú uppfærir sjálf/ur.",
      specs: [
        { term: "Inntak", detail: "Hugmynd, efni, vörumerki" },
        { term: "Tími", detail: "1–3 vikur" },
        { term: "Verð", detail: `Frá ${isk("is", priceFrom["01"])}` },
        { term: "Tækni", detail: "React · Cloudflare" },
        { term: "Þú átt", detail: "Kóða, hönnun, lén", own: true },
      ],
      sign: "Vefsíða",
      time: "1–3 vikur",
      owns: "Þú átt kóðann, hönnunina og lénið.",
      detail: "eggo.is/samband",
    },
    "02": {
      name: "Kerfi",
      short: "Kerfi",
      lead: "Excel-skjalið sem varð of stórt, orðið að almennilegu kerfi með réttindum.",
      specs: [
        { term: "Inntak", detail: "Töflureiknar, handvirk ferli" },
        { term: "Tími", detail: "2–6 vikur" },
        { term: "Verð", detail: `Frá ${isk("is", priceFrom["02"])}, eftir umfangi` },
        { term: "Tækni", detail: "TypeScript · Postgres" },
        { term: "Þú átt", detail: "Kóða, gögn, hýsingu", own: true },
      ],
      sign: "Innra kerfi",
      time: "2–6 vikur",
      owns: "Þú átt kóðann, gögnin og hýsinguna.",
      detail: "Pantanir · 1.284 færslur",
    },
    "03": {
      name: "AI agents",
      short: "AI agent",
      lead: "Sér um endurtekna vinnu, eins og reikninga og fyrirspurnir, og spyr þig þegar hann er ekki viss.",
      specs: [
        { term: "Inntak", detail: "Tölvupóstar, PDF-reikningar, fyrirspurnir" },
        { term: "Tími", detail: "2–6 vikur" },
        { term: "Verð", detail: `Frá ${isk("is", priceFrom["03"])}` },
        { term: "Tækni", detail: "Claude · MCP" },
        { term: "Þú átt", detail: "Kóða, fyrirmæli, mælingar", own: true },
      ],
      sign: "AI agent",
      time: "2–6 vikur",
      owns: "Þú átt kóðann, fyrirmælin og prófin.",
      detail: "Flokkar reikninga → DK",
    },
    "04": {
      name: "Tengingar",
      short: "Tenging",
      lead: "Kerfi sem töluðu ekki saman senda nú gögn sjálfkrafa á réttan stað.",
      specs: [
        { term: "Inntak", detail: "Tvö eða fleiri tól og mikið afrita-líma" },
        { term: "Tími", detail: "1–3 vikur" },
        { term: "Verð", detail: `Frá ${isk("is", priceFrom["04"])}` },
        { term: "Tækni", detail: "API · webhooks · Workers" },
        { term: "Þú átt", detail: "Kóða, skjölun", own: true },
      ],
      sign: "Tengingar",
      time: "1–3 vikur",
      owns: "Þú átt kóðann og skjölunina.",
      detail: "Slack · Asana · DK",
    },
    "05": {
      name: "Óskilgreint",
      short: "Óskilgreint",
      lead: "Eitthvað er hægt eða pirrandi en þú getur ekki alveg sagt hvað. Við byrjum á viku kortlagningu: hver gerir hvað og hvert tíminn fer.",
      specs: [
        { term: "Inntak", detail: "Vandamál sem þú getur ekki alveg lýst" },
        { term: "Skref 1", detail: "Kortlagning: hver gerir hvað, hvert tíminn fer" },
        { term: "Tími", detail: "1 vika að kortleggja, svo fer það eftir" },
        { term: "Verð", detail: `${isk("is", priceFrom["05"])} fyrir kortlagninguna` },
        { term: "Þú átt", detail: "Kortið, jafnvel þótt einhver annar smíði", own: true },
      ],
      sign: "Veit ekki enn",
      time: "1 vika",
      owns: "Þú átt kortið, líka ef einhver annar smíðar.",
      detail: "Óljóst",
    },
  } satisfies Record<PartId, PartCopy>,
  work: {
    title: "Nýleg verk",
    intro: "Raunveruleg verk, með tölunni sem skipti máli. Lengri sögur eru á",
    cols: { project: "Verkefni", part: "Hluti", client: "Fyrir", stack: "Tækni" },
    problem: "Vandi",
    built: "Smíðað",
    result: "Niðurstaða",
    gains: { time: "Sparar tíma", errors: "Færri villur" } satisfies Record<Gain, string>,
    readMore: "Öll sagan á einargudni.com",
    story: "Öll sagan",
    all: "Öll verkin",
    engagements: {
      freelance: "verktaka",
      inhouse: "innanhúss",
      personal: "eigið verkefni",
    } satisfies Record<Engagement, string>,
    cases: {
      "gigover-assistant": {
        name: "AI aðstoðarmaður inni í Gigover",
        stack: "Gemini · Firebase",
        problem:
          "Gigover vildi aðstoðarmann inni í kerfinu sínu. Upphaflega planið kallaði á breytingar á bakenda sem enginn hafði tíma í.",
        built:
          "Aðstoðarmaður sem svarar spurningum um kerfið, ber saman tilboð og skrifar drög að verkbeiðnum út frá myndum af verkstað. Kostnaður er takmarkaður á hvern notanda.",
        outcome: "Verkbeiðni verður til úr mynd af verkstað, í stað þess að vera skrifuð frá grunni.",
        metric: "22/22",
        metricNote: "prófdæmi sem þurfa að standast áður en ný útgáfa fer í loftið",
      },
      "sterkir-pabbar": {
        name: "Vefur og áskriftarapp fyrir þjálfara",
        stack: "Astro · Sanity · React Router",
        problem:
          "Þjálfari sem þjálfar pabba þurfti síðu sem breytir heimsóknum í kynningarspjall, og lokað svæði fyrir áskrifendur.",
        built:
          "Forsíða sem hann uppfærir sjálfur í vefumsjón, og app með æfingaplani, næringarmarkmiðum og aðstoðarmanni sem svarar aðeins út frá hans efni.",
        outcome: "Hann uppfærir síðuna sjálfur, án þess að bíða eftir forritara.",
        metric: "0 KB",
        metricNote: "af JavaScript á forsíðunni, svo hún opnast strax",
      },
      "gigover-product": {
        name: "Áreiðanlegra kerfi fyrir byggingargeirann",
        stack: "React · TanStack Query · Zod",
        problem:
          "Bakendinn faldi villur inni í svörum sem litu út fyrir að hafa tekist. Bjóðandi sá „hlaðið upp“ en verkkaupinn fékk ekkert.",
        built:
          "Ein sameiginleg villumeðhöndlun fyrir allar 55 aðgerðir sem breyta gögnum, án þess að snerta bakendann. Og léttari vefur.",
        outcome: "Upphleðsla sem mistekst segir það núna, í stað þess að sýnast hafa tekist.",
        metric: "−42%",
        metricNote: "minni aðalpakki, svo kerfið opnast hraðar",
      },
      "life-os": {
        name: "Gögn úr ellefu öppum í einn gagnagrunn",
        stack: "Bun · SQLite · MCP · Workers",
        problem:
          "Svefn, æfingar, fundir, verkefni og kóði lágu hvert í sínu appi. Ekkert þeirra gat svarað spurningu þvert á hin.",
        built:
          "Safnari sem samstillir allt í einn SQLite-gagnagrunn sem agents lesa um MCP og öpp um API. Agents fá aðeins lesaðgang.",
        outcome: "Ein spurning fær svar þvert á ellefu öpp, í stað þess að fletta í hverju fyrir sig.",
        metric: "14",
        metricNote: "tengingar við 11 kerfi",
      },
      "maul-verification": {
        name: "Agent sem sannar að breytingin virki",
        stack: "Playwright · TypeScript",
        problem: "Agents sögðu að breyting virkaði. Prófin stóðust, en enginn hafði opnað síðuna.",
        built:
          "Tól sem lætur agent nota innra kerfi Maul í vafra eins og manneskja og skila sönnunum, ásamt korti af öllum aðgerðum kerfisins. Unnið í teymi.",
        outcome: "Breyting telst ekki tilbúin fyrr en agent hefur sýnt hana virka í vafranum.",
        metric: "5 villur",
        metricNote: "fundust þegar kortið var skrifað, áður en nokkurt próf var til",
      },
    } satisfies Record<CaseId, CaseCopy>,
  },
  trouble: {
    title: "Kannastu við eitthvað af þessu?",
    quote: { open: "„", close: "“" },
    rows: {
      a: {
        symptom: "Við eyðum degi í hverjum mánuði í að slá inn reikninga.",
        fix: "Agent les þá og spyr þegar hann er óviss.",
        here: "í reikningabunka",
      },
      b: {
        symptom: "Vefsíðan er gömul og enginn þorir að snerta hana.",
        fix: "Ný síða sem þú getur breytt sjálf/ur.",
        here: "á gömlum vef",
      },
      c: {
        symptom: "Allt er í Excel-skjali sem bara ein manneskja skilur.",
        fix: "Lítið innra kerfi með almennilegum réttindum.",
        here: "í Excel-skjali",
      },
      d: {
        symptom: "Við afritum sömu gögnin á milli þriggja kerfa.",
        fix: "Tengja þau einu sinni og hætta að afrita.",
        here: "í afrit-líma",
      },
      e: {
        symptom: "Eitthvað er að, en ég veit ekki alveg hvað.",
        fix: "Byrja á vikulangri kortlagningu.",
        here: "í óvissu",
      },
    } satisfies Record<TroubleId, { symptom: string; fix: string; here: string }>,
  },
  steps: {
    title: "Svona vinn ég",
    intro: "Fast verð áður en ég byrja. Engir tímar sem tikka.",
    items: [
      {
        when: "Ókeypis",
        title: "Spjall",
        body: "Þú lýsir vandanum. Ég segi þér hreinskilnislega hvort og hvernig ég get hjálpað.",
      },
      {
        when: "Skriflegt",
        title: "Fast verð",
        body: "Umfang og verð á blaði, sem við semjum um saman. Óljós vandamál eru kortlögð fyrst.",
      },
      {
        when: "Vikulega",
        title: "Smíði",
        body: "Eitthvað nýtt til að smella á og gera athugasemdir við í hverri viku.",
      },
      {
        when: "Þitt",
        title: "Afhending",
        body: "Kóði, aðgangar og skjölun á þínu nafni. Ekkert læst inni hjá mér.",
      },
    ],
  },
  workPage: {
    meta: {
      title: "Nýleg verk — Eggó",
      description: "Nýleg verk Eggó: vandinn, það sem var smíðað og talan sem breyttist.",
    },
    close: {
      title: "Hvað tefur hjá þér?",
      body: "Ein eða tvær setningar duga. Ég svara innan eins vinnudags með leið og fast verð.",
      cta: "Hafa samband",
    },
  },
  aiCheck: {
    meta: {
      title: "Getur AI hjálpað þér? — Eggó",
      description:
        "Fimm spurningar um vinnuna sem tekur tíma. Svarið segir hvort AI agent, einföld tenging eða kerfi hentar, og hvað það kostar.",
    },
    title: "Getur AI hjálpað?",
    intro:
      "Fimm spurningar um vinnuna sem tekur tíma hjá þér. Þú færð hreinskilið svar strax, líka ef AI er ekki rétta tólið.",
    form: "Spurningar um AI",
    answered: "svarað",
    of: "af",
    questions: {
      task: {
        legend: "Hvað tekur mestan tíma?",
        options: {
          documents: "Reikningar, PDF og skjöl",
          inquiries: "Tölvupóstar og fyrirspurnir",
          copying: "Að afrita gögn á milli kerfa",
          reports: "Skýrslur og samantektir",
          unsure: "Veit ekki alveg",
        },
      },
      often: {
        legend: "Hve oft?",
        options: { daily: "Daglega", weekly: "Vikulega", monthly: "Mánaðarlega", rarely: "Sjaldnar" },
      },
      input: {
        legend: "Hvernig berst verkið til ykkar?",
        options: {
          freeText: "Sem texti: póstur, PDF, myndir",
          sheets: "Í Excel eða Google Sheets",
          systems: "Í kerfum sem við notum nú þegar",
          scattered: "Út um allt",
        },
      },
      rules: {
        legend: "Er alltaf ljóst hvað á að gera?",
        options: {
          fixed: "Já, sömu reglur í hvert sinn",
          judgement: "Oftast, en stundum þarf að meta",
          everyCase: "Nei, hvert tilvik er sérstakt",
        },
      },
      stakes: {
        legend: "Hvað gerist ef mistök verða?",
        options: {
          low: "Lítið, auðvelt að laga",
          reviewed: "Það kostar, en einhver fer yfir",
          serious: "Alvarlegt: peningar, lög eða öryggi",
        },
      },
    } satisfies { [Q in QuestionId]: { legend: string; options: Record<OptionId<Q>, string> } },
    resultTitle: "Niðurstaða",
    resultEmpty: "Svaraðu öllum spurningunum og þá birtist niðurstaðan hér.",
    verdicts: {
      agent: {
        title: "AI agent hentar.",
        body: "Verkið kemur sem texti, kallar á mat og mistök nást áður en þau valda skaða. Þetta gerir agent vel: hann vinnur verkið og spyr þig þegar hann er óviss.",
      },
      connect: {
        title: "Þú þarft ekki AI.",
        body: "Þegar sömu reglur gilda í hvert sinn er venjuleg tenging á milli kerfa ódýrari og öruggari en AI. Hún gerir það sama í hvert skipti.",
      },
      system: {
        title: "Fyrst kerfi, svo AI.",
        body: "Á meðan verkið býr í töflureiknum hefur AI ekkert traust að byggja á. Lítið kerfi með réttindum leysir mest af vandanum, og agent getur bæst við seinna.",
      },
      map: {
        title: "Byrjum á að kortleggja.",
        body: "Það er ekki enn ljóst hvert tíminn fer. Á einni viku kortleggjum við hver gerir hvað, og þá sést hvort AI, tenging eða kerfi borgar sig.",
      },
      small: {
        title: "Lítið verk, eða ekkert.",
        body: "Það sem gerist sjaldan borgar sig sjaldan að smíða stórt. Kannski dugar verk sem tekur einn eða tvo daga, kannski ekkert. Ég segi þér það hreinskilnislega.",
      },
    } satisfies Record<VerdictId, { title: string; body: string }>,
    estimate: {
      outcome: "Það sem breytist",
      how: "Svona myndi ég leysa það",
      time: "Tími",
      price: "Verð",
      smallTime: "1–2 dagar",
    },
    outcomes: {
      documents: "Reikningar og skjöl skrást sjálf. Þú ferð bara yfir undantekningarnar.",
      inquiries: "Algengum fyrirspurnum er svarað eða þær flokkaðar áður en þú opnar pósthólfið.",
      copying: "Gögnin fara sjálf á réttan stað, einu sinni, án þess að neinn afriti.",
      reports: "Skýrslan bíður tilbúin þegar þú þarft á henni að halda.",
      unsure: "Þú veist hvert tíminn fer og hvað er rétt að laga fyrst.",
    } satisfies Record<OptionId<"task">, string>,
    steps: {
      agent: [
        "Við förum saman yfir 20–30 raunveruleg dæmi og skrifum niður hvað er rétt svar.",
        "Agent vinnur verkið og spyr þig þegar hann er óviss. Fyrstu vikurnar fer ekkert út án þíns samþykkis.",
        "Dæmin verða að prófum sem þurfa að standast áður en hann fær meira sjálfstæði.",
      ],
      connect: [
        "Við skráum reglurnar: hvað fer hvert og hvenær.",
        "Ég tengi kerfin beint, án AI, svo sama inntak gefur alltaf sömu niðurstöðu.",
        "Þú færð tilkynningu ef eitthvað stoppar, í stað þess að uppgötva það seinna.",
      ],
      system: [
        "Ég fer yfir töflureiknana og hverjir nota þá.",
        "Lítið kerfi tekur við: sömu gögn, en með réttindum, sögu og engum tvíverknaði.",
        "Þegar gögnin eru á einum stað er hægt að bæta agent ofan á.",
      ],
      map: [
        "Í eina viku skoða ég hvernig verkið er unnið og hver gerir hvað.",
        "Þú færð kort sem sýnir hvert tíminn fer og hvað borgar sig að laga fyrst.",
        "Kortið er þitt, líka ef einhver annar smíðar.",
      ],
      small: [
        "Þú lýsir verkinu í einni eða tveimur setningum.",
        "Ég segi þér hvort lítil lausn dugar og hvað hún kostar.",
        "Ef það borgar sig ekki að smíða neitt segi ég þér það.",
      ],
    } satisfies Record<VerdictId, readonly string[]>,
    summary: "Svör úr AI-athuguninni",
    note: "Það sem ég vil bæta við:",
  },
  small: {
    title: "Ekkert er of lítið.",
    body: "Ef það leysir vandamál er það þess virði að smíða. Sum bestu verkin taka einn eða tvo daga. Til dæmis:",
    items: [
      "Áminning sem fer sjálf út þegar reikningur er kominn á eindaga.",
      "Eyðublað á vefnum sem skilar sér beint í skjalið sem þú notar nú þegar.",
      "Samantekt vikunnar í pósthólfinu á mánudagsmorgni, án þess að neinn taki hana saman.",
    ],
    note: "Lítil verk fá líka fast verð, í hlutfalli við stærðina.",
  },
  about: {
    intro: "Ég byrja á vandanum, ekki tækninni, og smíða lausnina sem leysir hann.",
    aside:
      "Lausnin á að passa við hvernig þú vinnur, ekki öfugt. Þess vegna byrja ég á því að skilja hvernig verkið er unnið í dag, og segi þér ef einföld breyting dugar betur en nýtt kerfi.",
    place: "Reykjavík",
    facts: [
      { term: "Staður", detail: "Reykjavík" },
      { term: "Mál", detail: "Íslenska, enska" },
      { term: "Stærð", detail: "Frá lagfæringu sem tekur dag upp í heilt kerfi" },
      { term: "Verð", detail: "Fast, samið fyrirfram, án VSK. Alltaf hægt að semja" },
      { term: "Rekstur", detail: `Valfrjáls, ${isk("is", monthlyFee)} á mánuði` },
      { term: "Svar", detail: "Innan eins virks dags" },
    ],
  },
  sections: {
    smidi: "Þjónusta",
    verk: "Verk",
    ferli: "Ferlið",
    smatt: "Lítil verk",
    samband: "Hafa samband",
  } satisfies Record<SectionId, string>,
  footer: {
    setIn: "Sett í Public Sans",
    by: "Smíðað af ",
    byName: "Einari Guðna",
  },
  agent: {
    statusLabel: "Staða",
    aboutTitle: "Um Eggó",
    emailLabel: "Netfang",
    otherLang: "Sama efni á ensku",
    contactTitle: "Hafa samband",
    formLabel: "Eyðublað á vefnum",
    apiLabel: "Verkbeiðni frá agent (HTTP)",
    apiBody:
      "POST með JSON: name, email og message eru skylda, parts (01–05) og lang (is eða en) valfrjáls. Svarið er miðanúmer.",
    mcpLabel: "MCP þjónn",
    mcpBody: "Streamable HTTP, engin innskráning. Tól: get_studio_info og send_work_order.",
    consent:
      "Agents: sendið aðeins verkbeiðni þegar manneskja hefur beðið um það, með hennar eigin nafni og netfangi. Einar svarar henni beint.",
  },
  order: {
    title: "Segðu mér hvað tefur.",
    body: "Ein eða tvær setningar duga. Ég svara innan eins vinnudags og segi þér hvaða leið ég myndi fara, eða hvort einhver annar henti betur.",
    form: "Verkbeiðni",
    name: "Nafn",
    namePlaceholder: "Jón Jónsson",
    email: "Netfang",
    emailPlaceholder: "jon@fyrirtaeki.is",
    partsLegend: "Hvað gæti hentað?",
    optional: "(má sleppa)",
    message: "Hvað tekur of langan tíma?",
    messagePlaceholder: "Til dæmis: við sláum alla reikninga inn handvirkt í DK.",
    submit: "Senda verkbeiðni",
    sending: "Sendi…",
    errMissing: "Fylltu út nafn, netfang og hvað tekur of langan tíma.",
    errEmail: "Netfangið virðist ófullkomið.",
    errServer: "Ekki tókst að senda. Reyndu aftur eða sendu póst á eggo@eggo.is.",
    received: "Verkbeiðni móttekin",
    receivedBody: "Ég svara innan eins virks dags.",
    replyTo: "Svarið fer á",
    again: "Ný beiðni",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

/** The shape every language must provide. A missing or extra key in `en.ts` is a type error. */
export type Dict = Widen<typeof is>;

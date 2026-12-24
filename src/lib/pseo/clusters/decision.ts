import type { PSEOPage } from "../pages";

/**
 * Decision-stage pages: people comparing ways to get a work tool built.
 * Written to be useful on their own, honest about when Torvi is the wrong choice,
 * and to avoid prices or product claims about other companies (always "check current pricing").
 */
const CTA = "From €49, one-time. Start today. If it is not for you, ask within 7 days for a full refund.";

const faqRefund = { q: "What if it is not right for me?", a: "Ask within 7 days of buying and you get a full refund. You can also read one full guide free on the sample guide page before you decide." };
const faqCode = { q: "Do I need to know how to code?", a: "No. You build by describing what you want to Claude and Cursor, then testing and refining the result. The guides tell you what to ask for at each step." };

export const decisionPages: PSEOPage[] = [
  {
    slug: "build-internal-tool-without-engineers",
    title: "Build an Internal Tool Without Engineers: What Works | Torvi",
    h1: "How to build an internal tool without engineers",
    metaDescription: "What a non-developer can realistically build with AI, what to leave to engineering, and the order that works. A practical guide, plus step-by-step help.",
    keyword: "build an internal tool without engineers",
    cluster: "internal_tools",
    pageType: "role_page",
    priorityScore: 62,
    body: {
      intro: "You can build a useful internal tool without an engineer, if you pick the right tool to build. The trick is not the AI. It is choosing something small, writing down how the process works first, and knowing what to hand back to engineering.",
      whatYouGet: [],
      whoItsFor: "Operations, product and consulting people who know exactly which tool their team needs and are tired of waiting for it.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "What you can realistically build yourself", body: [
        "Tools with one kind of user, a clear input and a clear output work best: a form that routes requests to the right person, a tracker that shows where each item stands, a report that assembles itself from notes, a checklist that reviews a document against your criteria.",
        "If you can describe the tool in two sentences, you can probably build a first version. If it needs a paragraph and three exceptions, shrink it until it fits in two sentences.",
      ] },
      { heading: "What to leave to engineering", body: [
        "Anything that handles payment details or sensitive personal records, anything that changes data in a production system, and anything many people will rely on every day with no one assigned to maintain it.",
        "A good use of your own build is a working prototype. It shows engineering exactly what you need, which makes their work faster even when they take over.",
      ] },
      { heading: "The order that works", body: [
        "First, write the process down. Most processes have never been written in full, and an AI cannot build what you cannot describe. Second, turn it into a one-page brief: who uses it, what goes in, what comes out, what it must never do.",
        "Third, build the smallest version using sample material. Fourth, put it in front of one real user and watch them use it. Fifth, ship it and name an owner who will look after it. Skipping the last step is why many home-built tools quietly die.",
      ] },
      { heading: "Where people get stuck", body: [
        "The demo works, then breaks as soon as real input arrives. A fix creates a new bug, and the project becomes impossible to reason about. Nobody owns the tool after the first month. Sensitive material gets pasted into an AI tool it should never have gone into.",
        "Each of these is avoidable with a structured path: small steps, a check at the end of each, and a plan for ownership before you start.",
      ] },
      { heading: "What you will need", body: [
        "An AI model such as Claude and an AI code editor such as Cursor. Both have free plans to start, with limits, and a longer build may need a paid plan. Check each tool's current pricing before you begin.",
      ] },
    ],
    faq: [faqCode, { q: "How long does a first tool take?", a: "It depends on the tool. The guides suggest four to six hours a week, and you set the pace." }, faqRefund],
  },
  {
    slug: "retool-alternative-for-non-developers",
    title: "Retool Alternatives for Non-Developers: Platform or DIY? | Torvi",
    h1: "Retool alternatives for non-developers: platform or build it yourself?",
    metaDescription: "Internal tool platforms or an AI-built tool of your own? When each makes sense for a non-developer, how costs differ, and how to start small.",
    keyword: "retool alternative for non developers",
    cluster: "internal_tools",
    pageType: "role_page",
    priorityScore: 55,
    body: {
      intro: "People searching for a Retool alternative usually want one of two things: a different platform, or a way to stop depending on a platform at all. Which is right depends on the tool, the data and the number of people who will use it.",
      whatYouGet: [],
      whoItsFor: "Non-developers who are weighing an internal tool platform against building a small tool themselves with AI.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "Two different routes", body: [
        "An internal tool platform gives you ready-made building blocks, connections to your databases and permission controls. You assemble the tool from those parts, and it runs on the vendor's system.",
        "An AI-built tool is software generated from your description. You own the code and decide where it runs. There are no building blocks to learn, but you carry more of the responsibility for testing it and looking after it.",
      ] },
      { heading: "When a platform is the better answer", body: [
        "When the tool must read and write live company data with proper access control, when many people will use it daily, or when your IT team needs audit trails and approval. Those needs are what platforms are built for.",
      ] },
      { heading: "When building it yourself wins", body: [
        "When the job is one small, repeated workflow, when you want to own the result, and when per-seat or per-builder pricing makes a tiny tool expensive to run. Platforms vary in how they charge, so check each vendor's current pricing.",
        "It also works well as a first step. Build a working version yourself, prove people use it, then hand engineering a brief and a prototype instead of a wish.",
      ] },
      { heading: "A sensible way to decide", body: [
        "Ask four questions. Who will use it, and how many? What data does it touch? Who will maintain it? What happens if it breaks for a day? Small answers point to building it yourself. Large answers point to a platform or to engineering.",
      ] },
    ],
    faq: [{ q: "Does Torvi replace an internal tool platform?", a: "No. Torvi teaches you to build small tools yourself with Claude and Cursor. For tools that need live production data, many users or IT governance, a platform or your engineering team is usually the better home." }, faqCode, faqRefund],
  },
  {
    slug: "cursor-vs-claude-code-for-non-developers",
    title: "Cursor vs Claude Code for Non-Developers | Torvi",
    h1: "Cursor vs Claude Code for non-developers",
    metaDescription: "Both let you build software by describing it. Here is how they differ for someone who does not code, and which is easier to start with.",
    keyword: "cursor vs claude code for beginners",
    cluster: "vibe_coding_training",
    pageType: "role_page",
    priorityScore: 57,
    body: {
      intro: "Cursor and Claude Code both let you build software by describing what you want. For a non-developer the practical difference is how much of the work you can see: one looks like an editor you can click around, the other lives in a text terminal.",
      whatYouGet: [],
      whoItsFor: "Managers, operators and consultants choosing a first AI coding tool.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "The short version", body: [
        "Cursor is an editor with AI built in. You see your files, the changes the AI proposes and the result, all in one window. For most non-developers that visibility makes it easier to start and easier to understand what went wrong.",
        "Claude Code works from the command line, where you type instructions and it edits the project for you. It is powerful, but a blank terminal is intimidating if you have never used one.",
      ] },
      { heading: "What matters more than the tool", body: [
        "Both tools produce good results when the instructions are clear and poor results when they are vague. The skill that matters most is writing a brief the AI can build from, then testing the result in small steps. That skill carries over between tools.",
      ] },
      { heading: "Costs", body: [
        "Both tools have usage limits and paid plans, and pricing changes. Check each tool's current pricing before you start. Cursor has a free plan with limited usage, so a longer build may need a paid plan.",
      ] },
      { heading: "What the Torvi guides use", body: [
        "The guides are written around Claude and Cursor, with the exact prompts to give and what to check in the result. If you later prefer a different tool, the habits you build still apply.",
      ] },
    ],
    faq: [{ q: "Which should I pick if I have never coded?", a: "Most people find Cursor easier to start with because you can see your files and changes. The bigger factor is learning to write a clear brief, which works in either tool." }, faqCode, faqRefund],
  },
  {
    slug: "vibe-coding-vs-no-code-internal-tools",
    title: "Vibe Coding vs No-Code for Internal Tools | Torvi",
    h1: "Vibe coding vs no-code for internal tools",
    metaDescription: "No-code platforms or AI-generated code? Where each fits for internal tools, the trade-offs in ownership and upkeep, and how to choose.",
    keyword: "vibe coding vs no code",
    cluster: "internal_tools",
    pageType: "role_page",
    priorityScore: 54,
    body: {
      intro: "No-code tools and vibe coding both let non-developers build software. They differ in what you end up with: a configuration inside someone else's platform, or code you own.",
      whatYouGet: [],
      whoItsFor: "People choosing how to build an internal tool without a developer.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "How they differ", body: [
        "No-code platforms give you pre-built blocks to arrange: forms, tables, automations. You are limited to what the blocks do, but the platform handles hosting, security basics and upgrades.",
        "Vibe coding means describing the tool in plain language and letting an AI write the code. There is almost no limit on what you can ask for, but you are responsible for testing it, keeping it running and deciding where it lives.",
      ] },
      { heading: "Where no-code fits", body: [
        "Standard patterns such as forms feeding a database, approval flows and simple dashboards, especially when the platform your company already uses has them built in.",
      ] },
      { heading: "Where vibe coding fits", body: [
        "Tools shaped around your specific process, anything the blocks cannot express, and cases where you want to own the result. It also tends to produce a clearer brief if engineering takes the tool over later.",
      ] },
      { heading: "The trade-off to be honest about", body: [
        "Code you own is code you maintain. A no-code platform absorbs some of that burden. If nobody will look after the tool, prefer the platform. If you will, building it yourself gives you more control.",
      ] },
    ],
    faq: [faqCode, { q: "Can I start with one and move to the other?", a: "Yes. A working tool is the best brief you can hand to a platform team or to engineering, whichever way you choose to go next." }, faqRefund],
  },
  {
    slug: "best-vibe-coding-course-for-non-developers",
    title: "How to Choose a Vibe Coding Course as a Non-Developer | Torvi",
    h1: "How to choose a vibe coding course if you are not a developer",
    metaDescription: "Video, live cohort or written guides? Seven questions to ask before paying for a vibe coding course, and where Torvi does and does not fit.",
    keyword: "best vibe coding course for non developers",
    cluster: "vibe_coding_training",
    pageType: "role_page",
    priorityScore: 59,
    body: {
      intro: "There are plenty of vibe coding courses. Most differ less in content than in format, price and what you walk away with. Use these questions to choose before you pay, whichever course you end up taking.",
      whatYouGet: [],
      whoItsFor: "Working professionals comparing ways to learn AI-assisted building.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "Seven questions worth asking", body: [
        "1. Do you finish with something you will use, or a demo project that is not yours? 2. Is it built around your job, or generic? 3. Can you see a sample before paying? 4. What is the refund policy, and is it clear? 5. How much of your time does it need, and when? 6. What happens when you get stuck? 7. What else will you have to pay for?",
      ] },
      { heading: "The three common formats", body: [
        "Video courses are cheap and flexible but easy to abandon, and the example project is usually the instructor's. Live cohorts add accountability and people, but fix your schedule and often cost more. Written, step-by-step guides are quick to scan and easy to return to, but offer less live interaction.",
        "None is best for everyone. If you need other people in the room to keep going, choose live. If your week is unpredictable, choose something you can pick up and put down.",
      ] },
      { heading: "Where Torvi fits", body: [
        "Torvi is written, self-paced guides matched to your role, ending with a tool built around your own work. There is an AI coach for questions about your build, and a certificate for what you ship. Guides are €49 one-time, or €79 with email support, and there is a 7-day full refund.",
        "It is not a live course and there is no cohort. You can read one full guide free before deciding.",
      ] },
      { heading: "Hidden costs", body: [
        "Most courses do not include the AI tools themselves. Claude and Cursor have free plans to start, with limits, and a longer build may need paid plans. Check current pricing before you start, and compare total cost, not only the course price.",
      ] },
    ],
    faq: [{ q: "Is there a free way to try Torvi first?", a: "Yes. The sample guide is one complete guide you can read free, and the free role kit gives you a prompt pack and a tool brief template." }, faqCode, faqRefund],
  },
  {
    slug: "is-vibe-coding-safe-for-work-tools",
    title: "Is Vibe Coding Safe for Work Tools? What to Check | Torvi",
    h1: "Is vibe coding safe for work tools?",
    metaDescription: "The real risks of AI-built work tools, the low-risk places to start, and what to check with IT before you build. A practical, honest guide.",
    keyword: "is vibe coding safe for business",
    cluster: "vibe_coding_training",
    pageType: "role_page",
    priorityScore: 52,
    body: {
      intro: "It can be, depending on what you build and what you put into it. AI-built tools are not unsafe by nature, but they make it easy to skip the checks that experienced engineers do automatically. Here is what to watch.",
      whatYouGet: [],
      whoItsFor: "Anyone about to build a tool for work with AI, and anyone asked by IT whether they should.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "The risks that matter", body: [
        "Sensitive material pasted into an AI tool it should not go into. Code that works but has security gaps you cannot spot. A tool that quietly stops working because nobody owns it. And a tool that reaches into systems it was never approved to touch.",
      ] },
      { heading: "Low-risk places to start", body: [
        "Tools that use only anonymised or non-sensitive material, run for you or a small team, and do not write to production systems. A research summariser, a report builder working from notes you have cleaned, or a review checklist are good first builds.",
      ] },
      { heading: "Before you connect anything real", body: [
        "Check your company's policy on AI tools and data. Tell IT or security what you built and what it touches, before it touches customer or employee records. If the answer is no, a prototype built on sample material is still a valuable brief for the team that can do it properly.",
      ] },
      { heading: "How the guides handle this", body: [
        "The guides include reminders to anonymise sensitive material before it goes into an AI tool. They do not replace your company's rules or a security review.",
      ] },
    ],
    faq: [{ q: "Should I tell my IT team?", a: "Yes, before the tool touches any real company data. It is much easier to agree the rules first than to fix a problem afterwards." }, faqCode, faqRefund],
  },
  {
    slug: "cost-to-build-an-internal-tool-with-ai",
    title: "What Does It Cost to Build an Internal Tool With AI? | Torvi",
    h1: "What does it cost to build an internal tool with AI?",
    metaDescription: "The real cost buckets of an AI-built internal tool: tools, usage, hosting and your time. How to estimate before you start, with no hidden surprises.",
    keyword: "cost to build an internal tool with ai",
    cluster: "internal_tools",
    pageType: "role_page",
    priorityScore: 53,
    body: {
      intro: "An AI-built internal tool costs far less than a development project, but it is not free. Four things add up: the AI tools, the usage they bill for, anywhere the tool runs, and your own time.",
      whatYouGet: [],
      whoItsFor: "Managers and operators budgeting for their first AI-built tool.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "The four cost buckets", body: [
        "AI tools: a model such as Claude and an editor such as Cursor, both with free plans that have limits. Usage: some setups bill by how much you use an AI model through its API. Hosting: a simple tool used by a small team often needs little, but check what your chosen host charges. Your time: usually the largest cost.",
        "Prices change often, so check each vendor's current pricing and avoid relying on figures in articles, including this one.",
      ] },
      { heading: "Compared with commissioning a developer", body: [
        "A developer or agency charges for time and for handling the parts you would not think of. Building yourself trades money for your own hours, and the work is less polished. For a small tool with one team as its user, that is often a good trade. For anything critical, it is not.",
      ] },
      { heading: "Estimating your own", body: [
        "List the tools you will need and read their current plans. Decide whether the tool needs an API key and how heavily it will be used. Decide where it will run. Then budget the hours: Torvi suggests four to six a week, and you set the pace.",
      ] },
      { heading: "What the Torvi guides cost", body: [
        "Guides are €49 one-time, or €79 with email support, with a 7-day full refund. They do not include the AI tools you build with, which are billed by those vendors.",
      ] },
    ],
    faq: [{ q: "What else do I pay for besides the guides?", a: "The AI tools you build with. Claude and Cursor both have free plans to start, but Cursor's free plan has limited usage, and the setup step asks you to create a Claude API key that Anthropic bills by usage. Check current pricing first." }, faqCode, faqRefund],
  },

  {
    slug: "best-ai-tools-for-operations-managers",
    title: "Best AI Tools for Operations Managers: Buy or Build | Torvi",
    h1: "The best AI tools for operations managers: what to buy and what to build",
    metaDescription: "AI tools for operations, by job: intake, reporting, status, handoffs and meetings. Which to buy, which to build yourself, and how to decide. No vendor hype.",
    keyword: "best ai tools for operations management",
    cluster: "ops_ai_tools",
    pageType: "role_page",
    priorityScore: 70,
    body: {
      intro: "Most lists of AI tools for operations are a pile of products. A better question is which operations jobs you want off your plate, and whether a ready-made product, a tool you build, or both is the right answer for each. This page works through that, job by job.",
      whatYouGet: [],
      whoItsFor: "Operations managers, chiefs of staff and BizOps leads choosing where to use AI first.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "Start with the job, not the tool", body: [
        "List the repeat work that costs your team the most hours: requests arriving in several places, weekly numbers pulled by hand, status chasing, handoffs that drop details, meetings that end without clear owners. Each of those is a different job, and the right tool differs for each.",
      ] },
      { heading: "The kinds of AI tool worth knowing", body: [
        "General AI assistants (such as Claude or ChatGPT) draft, summarise and reformat. Meeting note-takers capture and summarise calls. Workflow automation platforms connect apps and move information between them. Internal-tool and app builders let you assemble forms, trackers and dashboards. AI code editors (such as Cursor) let you build exactly the tool you describe.",
        "Products change quickly and so do their prices and features, so check each vendor's current details before you decide.",
      ] },
      { heading: "When to buy", body: [
        "Buy when the job is common, the product already does it well, and you do not need it shaped around your process. Meeting notes are the usual example: many products do the job and the differences are small.",
      ] },
      { heading: "When to build", body: [
        "Build when the job is specific to how your team works: a request router that follows your own rules, a weekly report in the exact format your leadership expects, a checklist that reviews work against your standards. A bought product forces you to adapt. A tool you build adapts to you, and you own it.",
        "You do not need to be a developer. With Claude and Cursor you describe the tool and refine it, and the Torvi operations guides take you through that in five steps: define it, build it, make it usable, get feedback, ship it.",
      ] },
      { heading: "A quick way to decide", body: [
        "Ask three questions. Does a product already do this the way you need? How many people will depend on it? What happens if it breaks for a day? If a product fits, buy it. If your process is unusual and the stakes are modest, build it. If many people depend on it or it touches sensitive records, involve IT first.",
      ] },
    ],
    faq: [
      { q: "Which first build is best for an operations manager?", a: "Pick one task that repeats weekly and is clearly yours, such as a request intake router or a weekly report builder. Small, frequent and yours is the best first build." },
      faqCode, faqRefund,
    ],
  },
  {
    slug: "vibe-coding-course-cost",
    title: "Vibe Coding Course Cost: Free to $2,300 Compared | Torvi",
    h1: "How much does a vibe coding course cost?",
    metaDescription: "From free intro courses to university certificates, here is what vibe coding courses cost, what you get at each price, and the extra costs people miss.",
    keyword: "vibe coding course price",
    cluster: "vibe_coding_training",
    pageType: "role_page",
    priorityScore: 66,
    body: {
      intro: "Vibe coding courses range from free to a couple of thousand dollars. The price tells you less than the format and what you finish with. Here is how the main price bands compare, and the extra costs that rarely appear on the course page.",
      whatYouGet: [],
      whoItsFor: "Working professionals deciding how much to spend on learning to build with AI.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "The price bands", body: [
        "Free: introductory courses from tool makers and learning sites, and free tutorials. Good for a first look, usually short and generic.",
        "Under about $25: video courses on marketplaces, which are often discounted heavily and priced per course. Quality varies a lot, so read the reviews and the preview.",
        "Subscriptions: learning platforms that charge monthly or yearly for access to a library, including vibe coding courses.",
        "Roughly $1,700 to $2,300: multi-week university certificates, listed in late 2026. You get structure, deadlines and a named institution.",
        "These bands come from public listings and change often, so check each provider's current price before you pay.",
      ] },
      { heading: "Where Torvi sits", body: [
        "Torvi is €49 one-time for the guides for your role, or €79 with email support, with a 7-day full refund. It is self-paced written guides rather than video or live classes, and it ends with a tool built around your own work.",
      ] },
      { heading: "The costs people miss", body: [
        "Most courses do not include the AI tools you build with. Claude and Cursor both have free plans with limits, and a longer build may need a paid plan. Some setups also bill by usage through an API key. Add your time too, which is usually the biggest cost.",
      ] },
      { heading: "How to judge value", body: [
        "Ask what you will have at the end. A tool you use at work is worth more than a certificate for a demo project. Ask whether you can see a sample first, and whether there is a clear refund policy. A free sample guide and a 7-day refund are the two things that make a low-priced course low-risk.",
      ] },
    ],
    faq: [
      { q: "Is a free course enough?", a: "It can be enough to decide whether you like the idea. Free courses tend to be short and generic, so most people who want a tool they use at work need something built around their job." },
      { q: "Does the price include the AI tools?", a: "Usually no. Claude and Cursor have free plans with limits, and a longer build may need a paid plan. Check each tool's current pricing." },
      faqRefund,
    ],
  },
  {
    slug: "best-ai-app-builders-for-business",
    title: "Best AI App Builders for Business, and When to Build | Torvi",
    h1: "The best AI app builders for business, and when to build your own",
    metaDescription: "How AI app builders differ, what to ask before choosing one, and when learning to build with Cursor and Claude is the better route. A practical guide.",
    keyword: "best ai app builder for business",
    cluster: "internal_tools",
    pageType: "role_page",
    priorityScore: 64,
    body: {
      intro: "AI app builders turn a description into a working app. For a business user they are tempting, and some are very good. The right choice depends on how much control you want and who will look after the result.",
      whatYouGet: [],
      whoItsFor: "Business users who need a tool built and are comparing AI app builders with other routes.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "Three kinds of AI app builder", body: [
        "Prompt-to-app builders generate a complete small app from a description and host it for you. Internal-tool platforms add AI to a set of ready-made building blocks and database connections. AI code editors, such as Cursor, help you write the code yourself and leave hosting and upkeep to you.",
      ] },
      { heading: "What to ask before you choose", body: [
        "Where will the app run, and who owns the code? What happens to your data? How is it priced as the number of users grows? Can you export it if you leave? Who fixes it when it breaks? Check each vendor's current terms and pricing, because both change often.",
      ] },
      { heading: "When a hosted builder is the right pick", body: [
        "When you want something live quickly, the tool is small, and you are happy for the vendor to host and maintain it. It is also a fine way to test an idea before investing more.",
      ] },
      { heading: "When to learn to build with Cursor and Claude", body: [
        "When you want to own the result, need something shaped around your process, or expect to keep changing it. It takes more care, because testing and upkeep are yours. The Torvi guides take you through that in five steps, using a real problem from your work.",
      ] },
      { heading: "Be honest about the limits", body: [
        "Any AI-built app needs testing before people rely on it, and anything touching sensitive data should involve IT or security. For a business-critical system, a developer's review is worth paying for.",
      ] },
    ],
    faq: [faqCode, { q: "Should I use a hosted builder or build my own?", a: "If you want speed and are happy for a vendor to run it, a hosted builder. If you want control, ownership and a tool shaped around your process, build it yourself with Claude and Cursor." }, faqRefund],
  },
  {
    slug: "best-ai-tools-for-consultants",
    title: "Best AI Tools for Consultants (and the Ones to Build) | Torvi",
    h1: "The best AI tools for consultants, and the ones worth building yourself",
    metaDescription: "Where AI helps a consultant: research, drafting, intake and reporting. What to buy, what to build, and how to protect client confidentiality.",
    keyword: "ai tools for consultants",
    cluster: "consult_ai_tools",
    pageType: "role_page",
    priorityScore: 63,
    body: {
      intro: "Most consultants already use an AI assistant. The bigger gain is turning the repeatable parts of your method into small tools you can reuse across clients. Here is where AI helps most, and where building your own beats buying.",
      whatYouGet: [],
      whoItsFor: "Independent consultants, fractional executives and small advisory teams.",
      ctaNote: CTA,
    },
    sections: [
      { heading: "Where AI earns its place", body: [
        "Research and synthesis: reading widely and pulling out themes. Drafting: first versions of decks, memos and proposals. Intake: turning a client's messy first message into a structured brief. Reporting: assembling status updates from notes. These are the jobs that repeat on every engagement.",
      ] },
      { heading: "Buy or build", body: [
        "General assistants and note-takers are fine to buy: many exist, and they do common jobs well. Build when the job is your method: your intake questions, your scoring approach, your report format. A tool built around your method is hard for a competitor to copy, and clients can keep using it.",
      ] },
      { heading: "Protect client confidentiality", body: [
        "Check your client agreements before putting client material into any AI tool. Anonymise names and figures while you build and test. Know where each tool sends and stores data, and check each vendor's current terms.",
      ] },
      { heading: "How to start", body: [
        "Choose one repeat task from your last engagement. Write down the steps, then build the smallest tool that does them. The Torvi consultant guides take you through it in five steps, from a one-page brief to a tool you can show a client.",
      ] },
    ],
    faq: [
      { q: "Can I use what I build with clients?", a: "Yes, the tool is yours. Anonymise client material while building, and follow your client agreements before connecting any real client information." },
      faqCode, faqRefund,
    ],
  },
];

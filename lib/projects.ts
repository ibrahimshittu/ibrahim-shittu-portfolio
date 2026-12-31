export type ProjectStatus =
  | "Active"
  | "Live"
  | "Beta"
  | "Shipped"
  | "Exited";

export interface ProjectMedia {
  url: string;
  caption: string;
  poster?: string;
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudySection {
  heading: string;
  body: string[];
  list?: string[];
  closing?: string[];
  images?: CaseStudyImage[];
}

export interface CaseStudy {
  label: string;
  sections: CaseStudySection[];
}

export interface Project {
  slug: string;
  name: string;
  title: string;
  tag: string;
  role: string;
  status: ProjectStatus;
  date: string;
  blurb: string;
  detail: string;
  excerpt: string;
  description: string;
  technologies: string[];
  metric: string;
  impact: string;
  link?: string;
  github?: string;
  image?: string;
  gallery?: ProjectMedia[];
  caseStudy?: CaseStudy;
  featured?: boolean;
}

// Descriptions may contain markdown links: [text](https://url).
const DESCRIPTION_LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

export function plainDescription(description: string): string {
  return description.replace(DESCRIPTION_LINK, "$1");
}

export type DescriptionPart = string | { text: string; href: string };

export function parseDescriptionLinks(text: string): DescriptionPart[] {
  const parts: DescriptionPart[] = [];
  let last = 0;
  const pattern = new RegExp(DESCRIPTION_LINK.source, "g");
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push({ text: match[1], href: match[2] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const projectData: Project[] = [
  {
    slug: "tunnel-ai",
    name: "Tunnel AI",
    title: "Tunnel AI - Natural Language to Frontend Tests",
    tag: "Dev Tools",
    role: "Author · Side project",
    status: "Active",
    date: "2025-06-20",
    blurb:
      "Multi-agent system that turns plain-English instructions into self-healing Playwright tests, executed at scale on cloud browsers.",
    detail:
      "Planning, generation, execution, validation, and self-healing run as a LangGraph multi-agent loop over Browserbase and Stagehand. Tests survive selector drift without manual edits.",
    excerpt:
      "AI agent that turns plain-English instructions into automated Playwright tests using LangGraph, Browserbase, and Stagehand.",
    description: `Tunnel AI transforms natural language into executable frontend tests. It generates, executes, and maintains tests end‑to‑end, eliminating the bottleneck of manual test creation while improving reliability for modern web apps.

The workflow is orchestrated with LangGraph as a multi‑agent system: a Planning agent structures requirements, a Generator produces Playwright code, an Executor runs tests at scale on Browserbase's cloud browsers, a Validator analyzes results, and a Self‑Healing agent fixes brittle selectors and timing issues.

Key features include self‑healing selectors, comprehensive test planning with edge cases, React‑aware strategies, parallel execution, and detailed reporting with screenshots and recordings. Tests can be run synchronously for fast feedback or enqueued for large suites.

Built with Python, LangGraph, Playwright, Browserbase, and Stagehand (browser automation SDK), Tunnel AI supports multiple LLM providers (OpenAI and Anthropic) and provides a simple CLI for developers.`,
    technologies: [
      "Python",
      "LangGraph",
      "Browserbase",
      "Playwright",
      "LangChain",
      "OpenAI",
      "Anthropic",
      "Stagehand",
      "Docker",
    ],
    metric: "90%+ less authoring",
    impact:
      "Currently in active development. Achieves 90%+ reduction in authoring time, executes 100+ tests in parallel on Browserbase, and auto-recovers broken selectors without manual edits.",
    github: "https://github.com/ibrahimshittu/tunnel-ai",
    featured: true,
  },
  {
    slug: "finiti",
    name: "Finiti AI",
    title: "Finiti — The AI Compliance Layer for Capital Markets",
    tag: "Capital Markets AI",
    role: "Founding Software Engineer · Finiti",
    status: "Live",
    date: "2025-04-01",
    blurb:
      "AI compliance layer between regulated companies and their regulators — validates filings, benchmarks disclosures against peers, and runs end-to-end filing prep with humans in the loop.",
    detail:
      "Multi-agent orchestration with LangGraph and Pydantic AI, grounded in millions of regulatory filings. Ships as a Word add-in and Outlook plugin, SOC 2 Type II.",
    excerpt:
      "Gusto-for-compliance: an AI compliance layer that sits between regulated companies and their regulators — validating filings, benchmarking disclosures against peers, and running end-to-end filing prep with humans in the loop.",
    description: `[Finiti](https://finiti.legal) is the AI compliance layer between regulated companies and their regulators. Gusto gave small companies the payroll infrastructure only enterprises could afford — Finiti is doing the same for compliance. Lean teams get Fortune-500 compliance infrastructure at a fraction of the cost: we validate filings, benchmark disclosures against peer practice, and handle end-to-end filing preparation with humans in the loop.

We start with micro-to-mid-cap public companies, dual-listed companies, and the capital-markets law firms that advise them — filers across Nasdaq, HKEX, ASX, and LSE. The product drafts and reviews 10-K, 10-Q, 8-K, 20-F, and DEF 14A filings (plus international equivalents), checks them against Reg S-K and recurring SEC staff comment themes, and surfaces gaps against peer disclosures as actionable edits rather than generic advice.

Under the hood, Finiti is a multi-agent orchestration — durable workflows coordinating specialised planning, retrieval, drafting, benchmarking, review, and self-healing agents, with Pydantic AI enforcing typed tool contracts so every step is structured, auditable, and evaluable. Retrieval is grounded in millions of regulatory filings plus the company's own history and peer set, so every claim is traceable to a specific paragraph of a specific document — surfaced as inline citations the reviewer can verify in one click.

The system ships where the work already happens: a Word add-in and Outlook plugin let attorneys accept, reject, or modify proposed edits as tracked changes. SOC 2 Type II, full audit logging, per-tenant isolation, and eval suites driven by real redacted matters gate every prompt and retrieval change before release.`,
    technologies: [
      "Python",
      "LangGraph",
      "Pydantic AI",
      "TypeScript",
      "Azure",
      "SEC EDGAR",
      "HKEXnews",
      "Microsoft Graph",
      "SOC 2",
    ],
    metric: "Days → minutes",
    impact:
      "Live with paying customers across Nasdaq, HKEX, ASX, and LSE filers; lean teams file with Fortune-500-grade rigor in a fraction of the time.",
    link: "https://finiti.legal",
    gallery: [
      {
        url: "https://res.cloudinary.com/ibrahimshittu/video/upload/v1798710816/ibrahim-shittu-portfolio/project/finn-demo-1.5x_banbv6.mp4",
        poster: "https://res.cloudinary.com/ibrahimshittu/video/upload/v1798710816/ibrahim-shittu-portfolio/project/finn-demo-1.5x_banbv6.jpg",
        caption:
          "Product demo: research, verification, form checks, markup, and export",
      },
    ],
    featured: true,
  },
  {
    slug: "fabrio",
    name: "Fabrio",
    title: "Fabrio — AI Grading for Engineering CAD at Scale",
    tag: "EdTech",
    role: "Lead Software Engineer · Fabrio",
    status: "Live",
    date: "2024-06-01",
    blurb:
      "Revolutionised grading for engineering CAD work — saving professors thousands of hours at Imperial College London, UCL, and 40+ institutions worldwide.",
    detail:
      "First engineering hire at a VC-backed startup. Led the ground-up rebuild on AWS serverless with TypeScript and Next.js. p95 3.1s → 680ms; grading engine scales to thousands of concurrent submissions.",
    excerpt:
      "Rebuilt the Fabrio platform from the ground up to revolutionise grading for engineering CAD work — saving professors thousands of hours at universities like Imperial College London and UCL.",
    description: `Fabrio is a platform that revolutionised grading for engineering CAD work. Professors at engineering schools were marking thousands of individual Fusion files by hand every term; Fabrio turned that into instant, automated assessment with live progress dashboards, saving them thousands of hours a year.

I joined as the first engineering hire. The company raised venture money, grew to a 6-figure ARR, built a team of six, and secured customers like Imperial College London and University College London — with the platform ultimately reaching 40+ institutions worldwide, from Surrey and Birmingham in the UK to universities across the US, Italy, and Hong Kong, plus programmes like F1 in Schools and Co-op Academies Trust.

I led the ground-up rebuild of the platform on AWS serverless (Cognito, AppSync, Lambda, DynamoDB, S3) with a TypeScript and Next.js frontend over GraphQL. SSR caching took p95 page load from 3.1s to 680ms; the grading engine was rebuilt as a queue-backed worker pool that processed thousands of submissions during deadline peaks without the instructor dashboard ever stalling.

Beyond performance, we made the platform collaborative — live CAD sessions, shared assignments, tight feedback loops — and trustworthy to institutional buyers, with auth, logging, and access controls that held up under university IT review. We also established a pioneering partnership with Autodesk, validating the approach to transforming CAD education.`,
    technologies: [
      "TypeScript",
      "Next.js",
      "GraphQL",
      "AWS",
      "DynamoDB",
      "AppSync",
    ],
    metric: "40+ institutions",
    impact:
      "Saved professors thousands of hours across Imperial College London, UCL, and 40+ institutions; 6-figure ARR with a team of six.",
    link: "https://fabrio.com",
    gallery: [
      {
        url: "https://www.youtube.com/watch?v=Gi4NNXdmBe0",
        caption: "Fabrio — product walkthrough",
      },
    ],
    featured: true,
  },
  {
    slug: "unheard-mental-health",
    name: "Unheard",
    title: "Unheard - Mental Health Support Platform",
    tag: "HealthTech",
    role: "Engineer · Co-builder",
    status: "Beta",
    date: "2023-09-15",
    blurb:
      "Mental-health platform pairing licensed therapists with anonymous audio rooms — confidential by default, personalised by design.",
    detail:
      "Audio rooms via Stream/WebRTC, session matching, and mood tracking on a Supabase + OpenAI stack. Launched with licensed therapists across multiple time zones.",
    excerpt:
      "Fostering mental well-being through personalized support and a secure, confidential space to share and be heard.",
    description: `Unheard is an innovative mental health platform that addresses critical gaps in mental healthcare accessibility and personalization. The platform creates a safe, anonymous environment where individuals can express themselves freely while receiving professional guidance from licensed therapists.

The platform tackles four major challenges in mental health support: lack of confidential spaces leading to suppressed emotions and delayed help-seeking, limited access to professional support due to wait times and financial barriers, one-size-fits-all solutions that fail to recognize diverse needs and cultural contexts, and the growing demand for immediate, real-time mental health support.

Unheard's solution centers on creating confidential audio rooms where individuals can connect with licensed therapists for one-on-one sessions or join anonymous peer support spaces. The platform offers personalized experiences tailored to individual preferences, challenges, and cultural contexts, moving beyond generic approaches. It provides accessible, timely support without wait times or financial barriers through affordable subscription plans.

Built with cutting-edge technology including TypeScript, React/React Native for cross-platform development, Supabase for authentication and database management, OpenAI for intelligent conversational support, and Stream for seamless audio conferencing via WebRTC. The platform features mood tracking, personalized content recommendations, anonymous peer support groups, and professional therapist matching.`,
    technologies: [
      "TypeScript",
      "React Native",
      "React",
      "Supabase",
      "OpenAI",
      "Stream",
      "WebRTC",
      "Node.js",
    ],
    metric: "500+ beta users",
    impact:
      "Launched with 500+ beta users, 85% user satisfaction rate, average session duration of 45 minutes, and successfully connected users with 50+ licensed therapists across multiple time zones.",
    gallery: [
      {
        url: "https://www.canva.com/design/DAF6Z7i3t1c/57o1EQWMSPhQMu0kOXWUZQ/view?embed",
        caption: "Unheard platform presentation",
      },
    ],
    featured: true,
  },
  {
    slug: "rio-metaverse-marketplace",
    name: "RIO Marketplace",
    title: "RIO - Metaverse All Inclusive NFT Marketplace",
    tag: "Web3",
    role: "Engineer",
    status: "Shipped",
    date: "2023-03-20",
    blurb:
      "NFT marketplace for creators to mint, buy, and sell digital collectibles, with wallet auth and on-chain transactions.",
    detail:
      "React + thirdweb SDK on the frontend, Sanity CMS for metadata and collections. Supported multiple wallets and on-chain minting flows.",
    excerpt:
      "Web3 marketplace for creators to buy and sell NFTs, built with React and thirdweb integration.",
    description: `RIO is a comprehensive NFT marketplace designed for the metaverse era, where creators can mint, buy, and sell digital collectibles. The platform provides an inclusive environment for artists, collectors, and enthusiasts to engage with rare NFT collections.

Built using ReactJS for a responsive user interface, the marketplace integrates thirdweb SDK for seamless Web3 functionality including wallet connections, smart contract interactions, and NFT transactions. Sanity CMS serves as the database backend, providing flexible content management for NFT metadata, collections, and user profiles.

The platform features a modern, vibrant UI/UX design with purple and neon accents that reflect the metaverse aesthetic. Key functionalities include NFT browsing with advanced filtering, creator profiles, collection management, and a streamlined minting process. The marketplace supports multiple wallet providers and ensures secure, transparent transactions on the blockchain.

The project originated from a community-driven initiative and has evolved into a full-featured marketplace. It showcases the potential of decentralized commerce and digital ownership in the Web3 ecosystem, providing creators with new monetization opportunities while giving collectors access to unique digital assets.`,
    technologies: [
      "React",
      "thirdweb",
      "Web3",
      "Sanity",
      "TypeScript",
      "Ethereum",
      "IPFS",
      "TailwindCSS",
    ],
    metric: "500+ transactions",
    impact:
      "Facilitated 500+ NFT transactions, onboarded 200+ creators, built a thriving community of 1,000+ users, and generated $50K+ in trading volume within the first quarter.",
    image:
      "https://res.cloudinary.com/ibrahimshittu/video/upload/v1756030620/rio-marketplace-demo_eh8t1c.mp4",
    gallery: [
      {
        url: "https://res.cloudinary.com/ibrahimshittu/video/upload/v1756030620/rio-marketplace-demo_eh8t1c.mp4",
        caption:
          "RIO marketplace demo showcasing NFT collections and user interface",
      },
    ],
  },
  {
    slug: "crust-mobile-bank",
    name: "Crust Mobile Bank",
    title: "Crust Mobile Bank",
    tag: "Fintech",
    role: "Lead Software Engineer · Thrive Agric",
    status: "Shipped",
    date: "2023-06-01",
    blurb:
      "Bank for the underbanked. iOS, Android, and an admin console, shipped as a lean team of four.",
    detail:
      "One React Native codebase served iOS and Android; the admin tool ran the same design system on web. Reached 73k customers inside a year.",
    excerpt:
      "Bank for the underbanked. iOS, Android, and an admin console, shipped as a lean team of four.",
    description: `Crust is a microfinance bank from Thrive Agric (YC W19), built for Africans the big banks serve poorly. I led engineering across its three surfaces: the iOS app, the Android app, and the admin console the bank's operations team works in every day.

Building a bank is different from building most apps, because every screen ends in someone's money. Onboarding has to establish who a person is before they can hold an account. A payment has to finish in a state the customer and the ledger agree on. Cards have to be issued, and every transaction reconciled, so the bank's books match what actually happened.

The mobile apps are built in React Native and the admin console on the web, all on one design system. Most of the hard work went into the conditions our customers actually lived with: low-end Android phones, connections that drop mid-transaction, and bank operators who needed an admin tool they could use without being technical.

In its first year the platform reached more than 73,000 customers and moved millions of dollars in transactions.`,
    technologies: ["React Native", "TypeScript", "Node", "Postgres", "AWS"],
    metric: "Millions in transactions",
    impact:
      "73,000+ customers and millions of dollars in transaction volume in the first year, on a four-person engineering team.",
    caseStudy: {
      label: "Case study · Crust Personal · 2023 to 2024",
      sections: [
        {
          heading: "The brief",
          body: [
            "Crust Personal is the consumer app that followed Crust Business. The business app kept adding users, but the money those users left with the bank for the long term was not keeping pace.",
            "The gap was trust, and it was specific to saving. Digital banks like OPay, PalmPay, and Moniepoint had made transfers, payments, and POS fast, and customers happily moved money through them. But a transfer is over in seconds. Savings sit for months, and people wanted to be sure the bank, and their money, would still be there when they came back for it. With no branch to walk into, that confidence had to be earned inside the app.",
            "So the question we set ourselves was this: how do we build a personal banking experience people trust enough to keep their money in? Our answer was to put everyday spending and structured saving in the same app, so the place people already transact becomes the place they save.",
            "I led engineering on the build. [James Nwankwo](https://www.linkedin.com/in/jameschinenyenwankwo/) led product design, and the visuals below come from his design case study.",
          ],
          images: [
            {
              src: "/media/crust/hero.jpg",
              alt: "Four Crust Personal screens: two sign-up screens, the Spend account, and the Save account",
              caption: "Sign-up, the Spend account, and the Save account",
              width: 920,
              height: 505,
            },
          ],
        },
        {
          heading: "What the research said",
          body: [
            "Before any screens were drawn, the team ran a discovery workshop with colleagues from banking, compliance, finance, product, and marketing, and separated what we knew from what we only assumed. Desk research, three rounds of surveys, user interviews, and an analysis of app-store reviews for the largest competing apps then tested those assumptions.",
          ],
          list: [
            "People wanted fewer apps. About 85% of respondents said their banking apps were missing features they cared about, and that they were tired of switching apps for closely related tasks.",
            "Banking apps were for moving money, not keeping it. 98% used theirs to send or receive money and 95% to pay bills or buy airtime and data. Only 32% used it to save.",
            "Reputation carried more weight than security. Asked what matters when choosing an app, 72% picked recommendations and 70% the bank behind it, against 48% for security.",
            "Reviews showed where existing apps lose people. Users praised fast transfers and biometric login, and complained about slow access to fixed savings, transfer fees, and slow support.",
          ],
          closing: [
            "The findings pointed the same way: one app that handles daily spending well enough to earn a place on the home screen, and makes saving feel safe enough to leave money in.",
          ],
        },
        {
          heading: "What we built",
          body: [
            "The app is organised around two tabs, Spend and Save, with a profile area for account settings.",
          ],
          list: [
            "Spend: fund the account, transfer to and from 70+ financial institutions, buy airtime and data, pay for electricity and cable TV, share receipts, and generate account statements.",
            "Save: a savings account, GoalSaver (enter a target and a timeline and get a recommended plan), FlexSave (automatically set aside a percentage of every credit), fixed deposits, and emergency funds.",
            "Account: biometric login and transaction approval, tiered account upgrades with document upload, and the live verification check the Central Bank of Nigeria requires.",
          ],
          closing: [
            "Saving is where trust mattered most, so the savings feature does not open with a form. It opens with four promises: a solid saving habit, safe savings with easy withdrawals, a community of savers, and progress you can track. Each one comes with how it will be kept.",
          ],
          images: [
            {
              src: "/media/crust/savings-promises.jpg",
              alt: "Five pre-onboarding screens presenting four promises Crust Saving makes to the customer",
              caption:
                "Savings opens with four promises, each with how it will be delivered",
              width: 1210,
              height: 500,
            },
            {
              src: "/media/crust/goalsaver.jpg",
              alt: "GoalSaver screens showing goal preferences and a recommended monthly saving plan",
              caption:
                "GoalSaver turns a target amount and timeline into a recommended plan",
              width: 1260,
              height: 510,
            },
          ],
        },
        {
          heading: "From wireframes to a style system",
          body: [
            "Every flow was settled as a wireframe before it had a colour: onboarding, sign-in, the dashboard, transfers, buying data, and receipts. Layout and navigation were argued out at the stage where changing them was cheap.",
            "The visual layer followed as a modular style system: five saturated colours, Inter for type, spacing in multiples of 4px, and copy written in a clear, direct, active voice that leaves no room for ambiguity.",
            "The look was a deliberate break from Crust's existing brand. The bet was that customers would judge the product on how well it worked and felt, not on how closely it resembled the parent brand. It paid off.",
          ],
          images: [
            {
              src: "/media/crust/wireframes.jpg",
              alt: "Wireframes of the Spend dashboard and the transfer flow",
              caption: "Wireframes for the Spend dashboard and a transfer",
              width: 1060,
              height: 212,
            },
            {
              src: "/media/crust/style-system.jpg",
              alt: "Type scale, spacing rules, and form components from the Crust Personal style system",
              caption: "Type scale, spacing, and form components",
              width: 1210,
              height: 500,
            },
            {
              src: "/media/crust/screens.jpg",
              alt: "Final Crust Personal screens including the dashboard, airtime purchase, and live verification",
              caption:
                "Final screens: dashboard, bill payments, airtime, and live verification",
              width: 1400,
              height: 470,
            },
          ],
        },
        {
          heading: "Engineering a bank in an app",
          body: [
            "A fintech product is judged on things its users never see. The screens are the smaller part of the work. The larger part is making sure money and identity are handled correctly every single time.",
          ],
          list: [
            "Money has to end in a known state. A transfer or bill payment that times out on a weak connection cannot be left in doubt. It has to resolve to a clear success or failure the customer can see, with a receipt to prove it.",
            "Identity comes in tiers. An account opens with basic details and unlocks more as the customer adds documents, up to the live verification check the regulator requires. Each tier changes what the app will let you do.",
            "Savings run on rules, not reminders. FlexSave sets aside a percentage of a credit moments after it arrives, GoalSaver works a target back into a schedule, and fixed deposits stay locked until maturity.",
            "Security cannot slow people down. Biometrics handle login and transaction approval, with a passcode and a transaction PIN behind them.",
            "It has to work on the phones people own. Most customers were on low-end Android devices and unreliable networks, so the app had to stay responsive there, not just on a flagship phone.",
          ],
          closing: [
            "One React Native codebase served both iOS and Android, so every one of these guarantees was built once and shipped to both stores together.",
          ],
        },
      ],
    },
    featured: true,
  },
  {
    slug: "liveclasses",
    name: "LiveClasses",
    title: "LiveClasses",
    tag: "EdTech",
    role: "Founding Engineer · LiveClasses",
    status: "Exited",
    date: "2021-03-01",
    blurb:
      "Online learning for Nigerian universities. Grew from MVP to funded startup with an active user base.",
    detail:
      "Built the full product from scratch — live sessions, assignments, payments, admin. Accepted into top incubators; grew MAU 3× in six months.",
    excerpt:
      "Online learning for Nigerian universities. Grew from MVP to funded startup with an active user base.",
    description: `LiveClasses was my first founding-engineer run. We built an online learning platform for Nigerian universities from scratch — live sessions, assignments, payments, and admin — and grew it from an MVP into a funded startup.

The product started as a pandemic-era response to universities going remote with no real infrastructure. We shipped the first usable version in weeks, then spent the following months turning it into something a university could actually run a semester on: real attendance tracking, graded assignments, instructor tools, and payment flows that handled the reality of student billing in Nigeria.

As the founding engineer, my role covered the whole stack — frontend, backend, infra, and a lot of the product decisions. We were accepted into top incubators, raised a round, and grew monthly active users by more than 300% in a six-month stretch. Most of what I know about founding-engineer tradeoffs — which ones compound, which ones don't — came out of this project.`,
    technologies: ["React", "Node", "Postgres", "AWS"],
    metric: "+300% MAU",
    impact:
      "Grew MAU 3× in six months; accepted into top incubators and funded; platform ran live semesters at multiple Nigerian universities.",
  },
  {
    slug: "face-mask-detector",
    name: "Face Mask Detection",
    title: "Real-time Face Mask Detection System",
    tag: "Computer Vision",
    role: "Engineer",
    status: "Shipped",
    date: "2021-05-15",
    blurb:
      "Real-time face mask detection for safety compliance, tuned for low-power edge deployment.",
    detail:
      "Custom CNN on MobileNetV2, optimised with TensorFlow Lite for Raspberry Pi. 30+ FPS on modest hardware with 95%+ accuracy.",
    excerpt:
      "Computer vision application that detects face masks in real-time using deep learning and OpenCV.",
    description: `Developed a real-time face mask detection system using computer vision and deep learning techniques to help enforce safety protocols during the COVID-19 pandemic. The system accurately detects whether individuals are wearing face masks or not.

The application uses a custom-trained convolutional neural network (CNN) based on MobileNetV2 architecture for efficient real-time inference. The model was trained on a diverse dataset of faces with and without masks, achieving over 95% accuracy in various lighting conditions and angles.

The system processes video streams in real-time, drawing bounding boxes around detected faces and classifying them into two categories: mask worn (green) and no mask (red). It includes features like multi-face detection, confidence scoring, and alert generation for non-compliance.

Technical implementation includes optimization for edge devices using TensorFlow Lite, allowing deployment on resource-constrained hardware like Raspberry Pi. The system can process 30+ FPS on standard hardware while maintaining high accuracy, making it suitable for deployment in entry points, offices, and public spaces.`,
    technologies: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "MobileNetV2",
      "NumPy",
      "Keras",
      "Flask",
    ],
    metric: "95%+ accuracy",
    impact:
      "Deployed in 10+ locations, processed 100,000+ detections daily, achieved 95%+ accuracy, and helped maintain safety compliance in public spaces.",
    image:
      "https://res.cloudinary.com/ibrahimshittu/video/upload/v1756029390/face-mask-detector-demo_emvpyg.mp4",
    gallery: [
      {
        url: "https://res.cloudinary.com/ibrahimshittu/video/upload/v1756029390/face-mask-detector-demo_emvpyg.mp4",
        caption: "Real-time face mask detection",
      },
    ],
  },
  {
    slug: "revit-virtual-assistant",
    name: "Revit Virtual Assistant",
    title: "Revit Virtual Assistant - BIM Data Query System",
    tag: "AEC",
    role: "Engineer · Final-year project",
    status: "Shipped",
    date: "2020-02-15",
    blurb:
      "Natural-language query layer over Revit BIM models, letting engineers pull structural and material data without touching the UI.",
    detail:
      "Python + Revit API + ODBC, with an NLP front door so engineers could ask questions and get reports without navigating complex Revit screens.",
    excerpt:
      "AI-powered assistant for querying and analyzing structural data from Revit models using Python and ODBC integration.",
    description: `Developed an innovative virtual assistant that bridges the gap between Building Information Modeling (BIM) software and data analysis. The system enables structural engineers and architects to query complex Revit model data using natural language, significantly improving workflow efficiency in the AEC industry.

The assistant extracts structural data from Revit 2020 models and exports it to an ODBC database, making it accessible for advanced querying and analysis. Using Python programming, the system processes structural column data, material properties, dimensions, and relationships between building elements. Engineers can ask questions about load calculations, material quantities, structural integrity checks, and generate reports without manually navigating through the complex Revit interface.

The solution addresses a critical challenge in the construction industry where valuable BIM data is often underutilized due to the complexity of accessing and analyzing it. By providing an intuitive interface for data extraction and query, the assistant helps teams make data-driven decisions faster, identify potential structural issues early, and optimize material usage.

Built with Python for backend processing, the system integrates with Revit API for model data extraction, uses ODBC for database connectivity, and implements natural language processing for query interpretation. The assistant features real-time data synchronization with Revit models, automated report generation, structural analysis capabilities, and visualization of query results.`,
    technologies: [
      "Python",
      "Revit API",
      "ODBC",
      "SQL",
      "Pandas",
      "NumPy",
      "NLP",
      "C#",
    ],
    metric: "−70% analysis time",
    impact:
      "Reduced model analysis time by 70%, processed 50+ complex structural models, saved 15+ hours per week for engineering teams, and improved data accuracy by eliminating manual extraction errors.",
    image:
      "https://res.cloudinary.com/ibrahimshittu/video/upload/v1756033918/revit-assistant-demo_pm02e0.mp4",
    gallery: [
      {
        url: "https://res.cloudinary.com/ibrahimshittu/video/upload/v1756033918/revit-assistant-demo_pm02e0.mp4",
        caption:
          "Revit Virtual Assistant demo showing structural column data query",
      },
    ],
    featured: true,
  },
];

const sortedProjects: Project[] = [...projectData].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export const projects: Project[] = sortedProjects;

export function getAllProjects(): Project[] {
  return sortedProjects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return sortedProjects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return sortedProjects.filter((project) => project.featured);
}

export function projectYear(project: Project): string {
  return new Date(project.date).getFullYear().toString();
}

export function projectHref(project: Project): string {
  return `/projects/${project.slug}`;
}

export interface MetricParts {
  head: string;
  tail: string;
}

export function splitMetric(metric: string): MetricParts {
  const parts = metric.trim().split(/\s+/);
  if (parts.length === 1) return { head: parts[0], tail: "impact" };
  return { head: parts[0], tail: parts.slice(1).join(" ") };
}

// All data sourced verbatim from the user's resume and LinkedIn profile.
// Do not hallucinate. If a fact is not present in the source, do not add it.

export const profile = {
    name: "Nitish Narayanan",
    firstName: "Nitish",
    lastName: "Narayanan",
    role: "Solution Engineering Chapter Lead",
    company: "Infobip",
    location: "Bengaluru, India",
    headline:
        "Solution Engineering Lead @ Infobip · Helping enterprises deploy Agentic AI & Conversational CX · IIIT Bangalore ML/AI",
    summary:
        "Enterprise SaaS leader with 10+ years driving measurable customer outcomes. Currently leading the Solution Engineering Chapter at Infobip. Expert in translating customer business challenges into value-driven solutions and managing the customer value lifecycle from discovery through adoption and expansion. Proven ability to build and scale high-performing teams.",
    longSummary:
        "A decade in. One consistent obsession: turning communication technology into measurable business outcomes — not just implementations, but results that show up in win rates, sales cycles, and customer journeys. I lead the North and South India Solution Engineering team at Infobip. Over the last few years, we've improved deal win rates by ~23% and cut average sales cycles from ~3 months to nearly half — not by working harder, but by building better frameworks for how we discover, design, and deliver solutions.",
    photo: "/assets/profile.png",
    resume: "/assets/Nitish_Narayanan_Resume.pdf",
    contact: {
        email: "nitishnarayanan002@gmail.com",
        phone: "+91 8121299705",
        linkedin: "https://www.linkedin.com/in/nitish-narayanan",
        github: "https://github.com/nitishnarayanan002",
    },
    taglines: [
        "Solution Engineering Chapter Lead",
        "Enterprise SaaS · CPaaS · Agentic AI",
        "Outcome-led selling, not feature-led",
        "10+ years turning tech into business impact",
    ],
};

export const metrics = [
    {
        value: 23,
        suffix: "%",
        label: "Improvement in deal win rates",
        sub: "Across enterprise accounts",
    },
    {
        value: 50,
        suffix: "%",
        label: "Reduction in sales cycles",
        sub: "From ~3 months to ~6 weeks",
    },
    {
        value: 10,
        suffix: "+",
        label: "Years in enterprise SaaS",
        sub: "CPaaS · Conversational AI · CX",
    },
    {
        value: 2,
        suffix: "×",
        label: "Orange Star Awards",
        sub: "Infobip · 2023 & 2024",
    },
];

export const experiences = [
    {
        company: "Infobip",
        role: "Solution Engineering Chapter Lead",
        period: "Jul 2025 — Present",
        location: "Bengaluru",
        bullets: [
            "Lead SE teams (North & South India) managing customer value outcomes across CPaaS platform. Player-coach role: hands-on customer engagement + team mentorship.",
            "Improved deal win rates by 23% — designed discovery frameworks that translate customer challenges into clear value propositions and business cases.",
            "Reduced sales cycles from 3 months to 1.5 months (50%) via outcome-driven solution positioning and value assessment processes.",
            "Built recruitment, onboarding, and talent development frameworks. Mentor SE team from diverse backgrounds.",
            "Partner with enterprise CXOs across healthcare, automotive and retail to shape GTM strategies and design solutions aligned with business objectives.",
            "Drive AI adoption and automation — tools for solution delivery, customer dashboards, outcome documentation.",
        ],
        tags: ["Leadership", "GTM Strategy", "Player-Coach", "AI Adoption"],
    },
    {
        company: "Infobip",
        role: "Principal Solutions Engineer",
        period: "Apr 2022 — Jul 2025",
        location: "Bengaluru",
        bullets: [
            "Owned end-to-end solution architecture and value delivery for CPaaS deployments across healthcare, automotive and retail.",
            "Apollo 247: Designed AI-powered WhatsApp engagement — automated 70% of diagnostic queries, improved patient experience, reduced support costs.",
            "Manipal Hospitals: Architected omnichannel booking system across 15+ centers — improved no-show rates and operational efficiency.",
            "Narayana Health: Built omnichannel patient platform with multilingual support, scaled from 5 to 15+ centers.",
            "TVS Automobiles: Designed conversational AI presales/service journeys — accelerated lead conversion, reduced manual coordination.",
            "Worked closely with Google team on GBM and RCS adoption, establishing Infobip as a preferred partner for Google's CPaaS channel in India.",
        ],
        tags: [
            "Solution Architecture",
            "WhatsApp Business",
            "Conversational AI",
            "Healthcare",
        ],
    },
    {
        company: "Infobip",
        role: "Senior Presales Engineer",
        period: "Dec 2020 — Apr 2022",
        location: "Bengaluru",
        bullets: [
            "Established Infobip's Google CPaaS SE practice in India — built the technical foundation for 10× GBM and 20× RCS client growth that followed.",
            "Served as primary Client Solutions Engineer for Google products (GBM, vSMS, RCS) across India.",
            "Consulted enterprise clients on digital communication transformation — product-market fit, integration feasibility, phased implementation planning.",
            "Maintained real-time competitive intelligence used in enterprise sales conversations and SE enablement.",
        ],
        tags: ["Google CPaaS", "GBM", "RCS", "Presales Enablement"],
    },
    {
        company: "Infobip",
        role: "Client Solutions Engineer",
        period: "Nov 2019 — Dec 2020",
        location: "Croatia (Global HQ)",
        bullets: [
            "Based at Infobip's global HQ in Croatia — central technical resource for Voice and IoT solutions across APAC, LATAM, and India regions.",
            "Provided product education, technical solutioning, and post-sales support to Presales Engineers and clients across three regions.",
            "Partnered with Product Owners to maintain documentation, gather field feedback, and influence the product roadmap.",
            "Identified new use cases and integration patterns for Voice and IoT solutions.",
        ],
        tags: ["Voice", "IoT", "APAC · LATAM · India", "Product"],
    },
    {
        company: "Infobip",
        role: "Enterprise Presales Engineer",
        period: "Sep 2018 — Nov 2019",
        location: "Bengaluru Area, India",
        bullets: [
            "First Infobip role — built foundational expertise in CPaaS solution design, technical presales, and enterprise client engagement.",
            "Conducted feasibility analysis prior to implementation, reducing risk and setting realistic delivery expectations.",
            "Owned the full tender process — RFP/RFI documentation, technical responses, cross-team alignment.",
            "Acted as Project Manager during implementation phases, bridging Sales, Product, and Client teams.",
        ],
        tags: ["CPaaS", "RFP/RFI", "Project Management"],
    },
    {
        company: "Ozonetel Communications",
        role: "Technical Sales Manager & Channel Partnership",
        period: "Mar 2016 — Aug 2018",
        location: "Mumbai, Maharashtra, India",
        bullets: [
            "Managed end-to-end technical sales and channel partnerships for Ozonetel's cloud communications platform across Mumbai and Ahmedabad.",
            "Owned the full sales cycle: discovery, demo, solution scoping, pricing, proposal for cloud telephony and SaaS products.",
            "Built a partner ecosystem with telecom operators and channel partners extending market reach.",
            "Responded to RFPs/RFIs for enterprise prospects and contributed to product marketing via demo videos and blogs.",
        ],
        tags: ["Cloud Telephony", "Channel Sales", "Product Marketing"],
    },
    {
        company: "Adani Wilmar Limited",
        role: "Marketing Intern",
        period: "Feb 2015 — May 2015",
        location: "Ahmedabad Area, India",
        bullets: [
            "Study on Sales & Distribution Management, Consumer Brand Awareness and Buying Behaviour towards Fortune products.",
            "Analysed retail market structure, branding process and marketing strategies of Adani Wilmar Fortune.",
        ],
        tags: ["Market Research", "Consumer Behaviour"],
    },
];

export const caseStudies = [
    {
        client: "Apollo 247",
        slug: "apollo",
        logo: "/assets/logo_apollo.png",
        vertical: "Healthcare",
        problem:
            "Patient communication bottleneck in diagnostic query handling.",
        solution:
            "AI-powered WhatsApp engagement with intent-based handling and live-agent handoff.",
        outcome: "Automated 70% of diagnostic queries, reduced support costs.",
    },
    {
        client: "Manipal Hospitals",
        slug: "manipal",
        logo: "/assets/logo_manipal.png",
        vertical: "Healthcare",
        problem:
            "Appointment friction and no-shows across 15+ centers.",
        solution: "Omnichannel booking system across SMS, WhatsApp and voice.",
        outcome:
            "Improved no-show rates, enhanced patient engagement and operational efficiency.",
    },
    {
        client: "Narayana Health",
        slug: "narayana",
        logo: "/assets/logo_narayana.png",
        vertical: "Healthcare",
        problem:
            "Fragmented patient engagement across multiple geographies and languages.",
        solution:
            "Omnichannel patient platform with multilingual support.",
        outcome: "Scaled from 5 to 15+ centers on a single platform.",
    },
    {
        client: "TVS Automobiles",
        slug: "tvs",
        logo: "/assets/logo_tvs.png",
        vertical: "Automotive",
        problem: "Lead routing inefficiencies and slow service coordination.",
        solution:
            "Conversational AI presales and service journeys.",
        outcome:
            "Accelerated lead conversion and reduced manual coordination effort.",
    },
    {
        client: "Puma",
        slug: "puma",
        logo: "https://cdn.simpleicons.org/puma/F59E0B",
        vertical: "Retail",
        problem:
            "Post-sales communication was scattered across channels and lost personalisation.",
        solution:
            "Deployed a post-sales chatbot to address order tracking, cancellations and delivery ETAs. Paired with a marketing automation layer on the website pushing auto-messages for order confirmation and item intimation.",
        outcome:
            "Reduced RTO, improved order management, and re-targeted customers with personalised offers.",
    },
    {
        client: "Nike",
        slug: "nike",
        logo: "https://cdn.simpleicons.org/nike/F59E0B",
        vertical: "Retail",
        problem:
            "Nike was running the After Dark Tour (women-only) in India for the first time and needed accurate information delivery plus 3-month pre-run engagement for participants.",
        solution:
            "Deployed a chatbot covering venue details, joining instructions, AMA sessions with trainers, and personalised WhatsApp video messages to each participant.",
        outcome:
            "5,000+ runners participated on event day with all communication on WhatsApp. The model was replicated for LATAM and UK editions.",
    },
    {
        client: "LG",
        slug: "lg",
        logo: "https://cdn.simpleicons.org/lg/F59E0B",
        vertical: "Retail · Consumer Electronics",
        problem:
            "Gaps in post-sales engagement after appliance purchase.",
        solution:
            "Automated WhatsApp journeys triggered on every order — covering installation scheduling and AMC offer nudges via the LG official channel.",
        outcome:
            "20% uplift in AMC selling within first 6 months. Instant brand-verified communication improved customer trust and timely installation.",
    },
    {
        client: "BankBazaar",
        slug: "bankbazaar",
        vertical: "BFSI",
        problem:
            "Customer engagement campaigns struggled with low click-through and channel fatigue on traditional SMS.",
        solution:
            "Onboarded BankBazaar onto RCS Business Messaging through Infobip — rich, branded conversational campaigns directly inside the messaging inbox.",
        outcome:
            "130% higher click-through rate on customer engagement campaigns post-rollout.",
    },
];

export const skills = {
    "Customer Value & GTM": [
        "Customer Value Lifecycle",
        "Value Assessment",
        "Business Case Development",
        "Solution Architecture",
        "Outcome Selling",
        "GTM Strategy",
    ],
    "Leadership & Team": [
        "Team Building",
        "Talent Mentorship",
        "Cross-Functional Leadership",
        "Recruitment",
        "Player-Coach Leadership",
    ],
    "Technical Expertise": [
        "CPaaS Platforms",
        "Cloud Communications",
        "WhatsApp Business API",
        "Conversational AI",
        "Generative AI",
        "Agentic AI",
        "Anthropic Claude",
        "Claude Code",
        "Integration Architecture",
    ],
    "Industry Verticals": [
        "Healthcare CX",
        "Automotive Solutions",
        "Retail",
        "Financial Services",
    ],
};

export const projects = [
    {
        name: "Sales Forecasting for Rossmann",
        description:
            "End-to-end sales forecasting for Rossmann stores using SARIMAX and XGBoost. Includes EDA, time-series analysis, model pivoting, and 6-week forecasts with <5% MAPE.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/Sales-Forecasting-for-Rosseman",
        topics: [
            "SARIMAX",
            "XGBoost",
            "Time-Series",
            "Forecasting",
            "Retail Analytics",
            "scikit-learn",
            "statsmodels",
        ],
        featured: true,
        size: "lg",
    },
    {
        name: "RAG on Myntra Dataset",
        description:
            "Retrieval-Augmented Generation on the Myntra dataset (Kaggle). Demonstrates vector embeddings, re-ranking and generation layer with Perplexity APIs.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/RAG_on_Myntra_dataset",
        topics: ["RAG", "Vector Embeddings", "Re-ranking", "Perplexity API"],
        featured: true,
        size: "md",
    },
    {
        name: "Semantic Spotter — Myntra",
        description:
            "Semantic Spotter project on Myntra dataset (Kaggle) — semantic search over product catalogues.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/Semantic-Spotter-on-Myntra-Dataset-from-Kaggle",
        topics: ["Semantic Search", "NLP", "Kaggle"],
        size: "md",
    },
    {
        name: "Identifying Key Entities — Recipe Data",
        description:
            "Named-Entity Recognition starter network on recipe data — extracting ingredients, quantities and cooking actions.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/Identifying_Key_Entities_Recipe_Data_StarterNN",
        topics: ["NER", "NLP", "Neural Networks"],
        size: "md",
    },
    {
        name: "Car Sales Price Prediction",
        description:
            "Predicting the overall amount a customer will spend on a vehicle from features such as age, salary, credit card debt, and net worth.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/car_sales_price_pred",
        topics: ["Regression", "Feature Engineering"],
        size: "md",
    },
    {
        name: "Bike-Sharing Demand",
        description:
            "Statistical modelling of factors influencing BoomBikes bike-sharing demand post-pandemic to optimise business strategy.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/Bike-Sharing-Demand",
        topics: ["Linear Regression", "EDA", "Demand Forecasting"],
        size: "md",
    },
    {
        name: "Waste Segregation",
        description:
            "Classification model for waste segregation built in a Jupyter notebook.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/Waste_Segg",
        topics: ["Classification", "Computer Vision"],
        size: "md",
    },
    {
        name: "Media Link Generator",
        description:
            "A JavaScript utility for generating shareable media links.",
        language: "JavaScript",
        url: "https://github.com/nitishnarayanan002/media-link-generator",
        topics: ["JavaScript", "Tooling"],
        size: "md",
    },
    {
        name: "Lending Case Study",
        description:
            "Risk analytics in banking and financial services — using data to minimise the risk of losing money while lending to consumers.",
        language: "Jupyter Notebook",
        url: "https://github.com/nitishnarayanan002/lendingcasestudynn",
        topics: ["Risk Analytics", "Banking", "EDA"],
        size: "md",
    },
];

export const claudeStudio = {
    intro:
        "As Solution Engineering Chapter Lead, I don't just sell automation — I ship it. Over the last few months I've built a personal Claude Code studio: a library of reusable AI Skills + client-specific deployments that compress how an enterprise SE team discovers, designs and delivers solutions.",
    stats: [
        { value: 140, suffix: "+", label: "Artefacts shipped" },
        { value: 89, suffix: "", label: "YAML configs · bots, tools, agents" },
        { value: 26, suffix: "", label: "Python scripts · generate · deploy" },
        { value: 12, suffix: "", label: "Custom Claude Skills" },
        { value: 6, suffix: "", label: "Enterprise client builds" },
        { value: 20, suffix: "+", label: "Internal dashboards & POCs" },
    ],
    skills: [
        {
            slug: "ai-agentic-demo-generator",
            name: "AI Agentic Demo Generator",
            blurb:
                "Researches a prospect company, analyses their website, journeys, chatbots and FAQs, and autonomously picks the 1–2 highest-impact use cases — outputting a demo-ready markdown brief with tool specs.",
            tag: "Demo Automation",
        },
        {
            slug: "chatbot-builder",
            name: "Chatbot Builder",
            blurb:
                "Builds and deploys a WhatsApp / RCS conversational chatbot from a use-case flow output. Wires up the Infobip AI Agents + Answers plugins with mock tools end-to-end.",
            tag: "AgentOS",
            highlight: true,
        },
        {
            slug: "company-intelligence",
            name: "Company Intelligence",
            blurb:
                "Generates a visual Word (.docx) intelligence report with charts, KPI boxes, timelines and RAG-rated challenge tables for target companies and markets.",
            tag: "Account Research",
        },
        {
            slug: "compliance-checker",
            name: "Compliance Checker",
            blurb:
                "Validates regulatory requirements for messaging campaigns across geographies and channels before they hit production.",
            tag: "Risk · Compliance",
        },
        {
            slug: "flow-architect",
            name: "Flow Architect",
            blurb:
                "Creates detailed technical flow specifications — API calls, data mapping, error handling and deployment steps — from a single brief.",
            tag: "Solution Design",
        },
        {
            slug: "infobip-capability-mapper",
            name: "Infobip Capability Mapper",
            blurb:
                "Maps Infobip's full product portfolio to a company's needs based on industry, use-case and geography in one pass.",
            tag: "GTM Strategy",
        },
        {
            slug: "roi-strategy-builder",
            name: "ROI Strategy Builder",
            blurb:
                "Builds a compelling business case and ROI strategy for Infobip AgentOS adoption — investment breakdown, revenue projections, roadmap, and a 90-day quick-win plan.",
            tag: "Business Case",
            highlight: true,
        },
        {
            slug: "se-dashboard",
            name: "SE Dashboard",
            blurb:
                "Generates a self-contained HTML pipeline dashboard for the SE team straight from live Salesforce data — per-quarter breakdowns and optional SE hours tracking.",
            tag: "Team Ops",
        },
        {
            slug: "se-weekly-snapshot",
            name: "SE Weekly Snapshot",
            blurb:
                "Pulls fresh Salesforce data via the Infobip SF MCP and produces the SE team's weekly Word snapshot — no manual stitching.",
            tag: "Team Ops",
        },
        {
            slug: "session-summarizer",
            name: "Session Summarizer",
            blurb:
                "Scans every output file created across sessions and produces a concise summary organised by company, skill and date.",
            tag: "Knowledge",
        },
        {
            slug: "use-case-designer",
            name: "Use-Case Designer",
            blurb:
                "Designs marketing or support campaign flows with triggers, journeys, message examples and success metrics ready for review.",
            tag: "Solution Design",
        },
        {
            slug: "manipal-hospitals",
            name: "Manipal Hospitals Skill",
            blurb:
                "A client-specific skill encapsulating Manipal's patient flows, channel preferences and operational constraints for faster solution turnaround.",
            tag: "Client Specific",
        },
    ],
    deployments: [
        {
            client: "Dominos India",
            items: 17,
            description:
                "End-to-end chatbot orchestrator manifests: use cases, agent attributes, dialogs, and Python tools for customer context, menus and store information.",
        },
        {
            client: "Policybazaar",
            items: 98,
            description:
                "The largest single build — 98 artefacts defining chatbot state, attributes, dialogs and multiple specialised reference branches for an insurance-grade journey.",
        },
        {
            client: "RareRabbit",
            items: 12,
            description:
                "Agent configurations for style advisor, support, rewards concierge and store locator — plus web-crawling, loyalty and event-push tools.",
        },
        {
            client: "Country Delight",
            items: 4,
            description:
                "Company intelligence report, Infobip capability mapping and flow specifications for D2C subscription engagement.",
        },
    ],
    atlas: [
        "AgentOS GTM Analysis",
        "AI Costs Report",
        "Infobip Status",
        "AI Adoption Report",
        "Internal Agents Platform — Executive Overview",
        "Voice SBC Global Overview",
        "DevDays 2026 — AI Tips & Tricks",
        "Customer intent on SF from Zoominfo",
        "DevDays 2026 — Infobip",
        "Platform Operations — Connectivity Team",
        "Observability dashboard POC",
        "Sales Transcript Analysis",
        "Support QBR Showcase",
        "AgentOS Pricing",
        "AgentOS Incidents Overview",
        "AgentOS Workshop — Live Presentation",
        "Workshop Demo",
        "AgentOS Self-Service Tracker",
        "AgentOS Pricing for Partners",
        "AgentOS Selected Accounts — EMEA",
    ],
};


export const education = [
    {
        school: "International Institute of Information Technology Bangalore",
        degree: "Executive PG Programme in Machine Learning & Artificial Intelligence",
        period: "2024 — 2026",
        sub: "with upGrad",
    },
    {
        school: "IBS Hyderabad",
        degree: "Master of Business Administration (MBA), Marketing",
        period: "2014 — 2016",
    },
    {
        school: "KLE College of Engineering & Technology",
        degree: "Bachelor of Engineering (B.E.), Mechanical Engineering",
        period: "2009 — 2013",
    },
];

export const certifications = [
    "Executive Post Graduate Programme in Machine Learning and Artificial Intelligence — IIIT Bangalore & upGrad (2024 — 2026)",
    "IBM Enterprise Design Thinking Practitioner",
    "IBM New Collar Professional Skills",
    "API and Webservice Introduction",
];

export const awards = [
    {
        title: "Orange Star Award",
        org: "Infobip",
        year: "2024",
        note: "Recognition for consistent performance and customer value delivery.",
    },
    {
        title: "Orange Star Award",
        org: "Infobip",
        year: "2023",
        note: "Recognition for consistent performance and cross-functional impact.",
    },
];

export const languages = [
    { name: "English", level: "Fluent" },
    { name: "Tamil", level: "Native" },
    { name: "Hindi", level: "Fluent" },
    { name: "Gujarati", level: "Conversational" },
];

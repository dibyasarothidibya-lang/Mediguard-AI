from .models import DocsSettings, PitchSection

SEED_PITCH_SECTIONS = [
    # --- ENGLISH PITCH (1-7) ---
    {
        "order": 1,
        "slug": "the-problem-patient-safety",
        "title": "1. The Problem: Why Patient Safety Breaks After the Consultation Ends",
        "body": (
            "Millions of patients leave clinics and hospitals every day holding handwritten prescriptions, "
            "dense lab reports, and medicine strips they cannot fully read or verify.\n\n"
            "In busy healthcare environments, doctors often have only a few minutes per consultation. "
            "Once a patient steps outside, three serious safety risks begin:\n\n"
            "- **Medication confusion:** Patients misunderstand dosage timing, drug purpose, or unsafe drug combinations.\n"
            "- **Counterfeit and expired drug risks:** Everyday families and small pharmacies have no fast way to cross-check packaging, batch codes, or registration numbers against official registries.\n"
            "- **Language and literacy barriers:** Dense English medical jargon leaves patients anxious, causing missed doses, incomplete treatment, or delayed follow-up care.\n\n"
            "MediGuard AI was built to solve this exact public-health gap—making verified medical clarity "
            "accessible to anyone in seconds, without ever replacing a licensed doctor."
        ),
        "callout": (
            "Deployment Transparency: MediGuard AI is already live today at https://mediguard-ai.equisaas-bd.com/ "
            "as a working web and mobile verification platform. The physical hospital information booths and deep "
            "institutional integrations detailed in this deck represent our next-phase pilot roadmap."
        ),
    },
    {
        "order": 2,
        "slug": "the-solution-verified-clarity",
        "title": "2. The Solution: Verified Clarity at the Point of Care",
        "body": (
            "MediGuard AI is a safety-first healthcare intelligence platform that connects everyday patients, "
            "verified regulatory drug databases, and healthcare institutions.\n\n"
            "**What works live today:**\n\n"
            "1. **Instant Medicine & Packaging Verification:** Patients scan a blister pack, GS1 DataMatrix/2D barcode, "
            "or medicine name in any mobile browser to verify authenticity against official Bangladesh DGDA and U.S. openFDA/NDC registries.\n"
            "2. **Clear, Citation-Locked Explanations:** Translates complex clinical drug labels and prescriptions into "
            "plain, calm language—explaining intended use, dosage guidance, and potential drug-drug interactions requiring a doctor's review.\n"
            "3. **Unverified Drug Protection:** Instead of guessing, MediGuard AI displays clear authenticity badges "
            "(Verified, Mismatch, or Unregistered) so patients immediately spot suspicious or unrecognized medications.\n\n"
            "**Our Next-Phase Vision — Zero-Friction Hospital Information Booths:**\n"
            "To eliminate app-download barriers for elderly, stressed, or low-literacy patients, our pilot roadmap "
            "introduces compact, self-service MediGuard AI booths inside hospital waiting rooms and pharmacy corridors. "
            "Patients simply scan a prescription or diagnostic report to receive a structured, Bangla-English care summary "
            "and focused questions to bring back to their doctor."
        ),
        "callout": "",
    },
    {
        "order": 3,
        "slug": "safe-by-design-architecture",
        "title": "3. Why MediGuard AI Is Safe by Design (Zero-Hallucination Architecture)",
        "body": (
            "Most consumer AI chatbots are dangerous in healthcare because they guess fluently when they do not know "
            "the answer. MediGuard AI is engineered from the ground up to refuse guessing.\n\n"
            "- **Deterministic Verification First, AI Second:** Before an LLM generates a single word, deterministic Python rules and dedicated MCP tools parse GS1 barcodes (GTIN, batch, expiry) and cross-check DAR/NDC registration codes directly against authoritative databases.\n"
            "- **Corrective RAG (CRAG) Refusal Guardrails:** Every safety claim must cite an exact retrieved `[DGDA-DAR]` or `[openFDA-NDC]` source record. If a medication falls below confidence thresholds, generation is automatically blocked and an explicit Unverified Warning is shown.\n"
            "- **Strict Non-Diagnostic Boundaries:** MediGuard AI never diagnoses diseases or prescribes treatment. It explains verified documentation and prepares patients for safer conversations with clinicians.\n"
            "- **Privacy-First Ephemeral Processing:** Medicine packaging photos are processed strictly in memory—zero user images are stored, and zero personal medical records are collected."
        ),
        "callout": "",
    },
    {
        "order": 4,
        "slug": "ai-native-dual-market",
        "title": "4. AI-Native Innovation & Dual-Market Data Engineering",
        "body": (
            "MediGuard AI combines deep systems engineering with responsible, cost-efficient AI design built to run "
            "smoothly on low-end mobile networks:\n\n"
            "- **Dual-Market Regulatory Interoperability:** Unifies ~50,000 normalized drug records across Bangladesh's Directorate General of Drug Administration (DGDA) and the U.S. openFDA/NDC datasets inside PostgreSQL + pgvector—delivering sub-50ms exact lookups (B-tree/GIN) paired with HNSW semantic search.\n"
            "- **Tiered Multi-Model Intelligence:** Routes fast OCR cleanup, Bangla-English phonetic normalization, and structured extraction to Gemini 2.5 Flash while reserving Gemini 2.5 Pro for complex regulatory cross-checking and citation-locked summaries—alongside local Ollama/GGUF benchmarking for offline privacy fallback.\n"
            "- **Over 60% Input Token Reduction:** Achieved through regulatory payload field pruning, Gemini Context Caching, semantic chunk deduplication, strict JSON schemas (Pydantic + Zod), and PostgreSQL canonical caching.\n"
            "- **Modular MCP Infrastructure:** Powered by 5 custom Python FastMCP servers (`mediguard-regulatory-mcp`, `mediguard-gs1-scanner-mcp`, `mediguard-citation-guard-mcp`, `mediguard-interaction-mcp`, and `mediguard-ocr-normalizer-mcp`) that keep the system model-agnostic and ready for pharmaceutical serialization partners.\n"
            "- **Proven Quality Assurance:** Every prompt version (v1–v4) is validated against a 50-case edge-case regression suite covering look-alike brand names, blurry blister-pack scans, expired batches, and counterfeit queries."
        ),
        "callout": "",
    },
    {
        "order": 5,
        "slug": "shared-public-health-impact",
        "title": "5. Shared Public Health Impact: Value Across the Entire Care Ecosystem",
        "body": (
            "MediGuard AI is designed so every participant in healthcare benefits ethically from better understanding:\n\n"
            "- **For Patients & Families:** Eliminates confusion around prescriptions and lab reports, protects vulnerable households from unverified or expired medicines, and bridges the Bangla-English clinical language gap.\n"
            "- **For Doctors, Nurses & Pharmacists:** Reduces repetitive clarification fatigue at busy counters, reinforces accurate dosage adherence, and lets clinicians dedicate more time to complex care—always complementing, never replacing, medical professionals.\n"
            "- **For Hospitals & Clinics:** Strengthens patient trust, improves follow-up completion and treatment continuity, modernizes the care experience with visible digital transparency, and reduces preventable medication errors.\n"
            "- **For Regulators & Pharma Manufacturers:** Creates an extensible, MCP-ready verification layer where manufacturers can connect serialized GS1 batch registries to combat counterfeit distribution nationwide."
        ),
        "callout": "",
    },
    {
        "order": 6,
        "slug": "ethical-sustainability-scalability",
        "title": "6. Ethical Sustainability & Enterprise Scalability",
        "body": (
            "To ensure patients never face paywalls, intrusive ads, or data exploitation, MediGuard AI follows a "
            "transparent B2B healthcare infrastructure model:\n\n"
            "1. **Free Patient Access:** Core verification and plain-language medicine guidance remain accessible to everyday patients at zero cost.\n"
            "2. **Institutional Software Licensing (SaaS):** Hospitals, diagnostic centers, and clinic networks subscribe to MediGuard AI's hosted intelligence, regulatory updates, analytics, and SLA support.\n"
            "3. **Turnkey Hospital Booth Deployments:** Healthcare facilities can deploy compact physical MediGuard AI information stations in OPD and pharmacy lobbies through hardware purchase or lease models.\n"
            "4. **Enterprise System & Pharma Integrations:** API and MCP integrations connect MediGuard AI with existing Hospital Management Systems (HMS), pharmacy catalogs, and verified pharmaceutical batch registries.\n\n"
            "Because the architecture is already dual-market (Bangladesh DGDA + U.S. openFDA), the exact same regulatory "
            "engine can onboard additional national drug registries across South Asia, Southeast Asia, and global markets."
        ),
        "callout": "",
    },
    {
        "order": 7,
        "slug": "validation-roadmap-closing",
        "title": "7. Validation Roadmap & Closing Vision",
        "body": (
            "We believe healthcare AI earns trust through measured clinical validation, not hype. Our rollout follows "
            "a disciplined three-stage path:\n\n"
            "- **Stage 1 — Live Platform & Community Validation (Now):** Expand verification accuracy across our ~50,000-record dual-market index at https://mediguard-ai.equisaas-bd.com/ and refine Bangla-English OCR performance with real-world feedback.\n"
            "- **Stage 2 — Single-Hospital Safety Pilot (60–90 Days):** Deploy 1–2 physical MediGuard AI information booths in a partner hospital's OPD lobby to measure patient comprehension scores, scan accuracy, adherence confidence, and clinician time saved.\n"
            "- **Stage 3 — Multi-Institution & Regional Scale:** Integrate directly with hospital systems, pharmacy verification networks, and serialized pharmaceutical registries—scaling trusted healthcare intelligence from Bangladesh to the world.\n\n"
            "Understanding your own medicine should never be a privilege. MediGuard AI turns every prescription, blister "
            "pack, and lab report into verified, human-centered clarity—building safer healthcare infrastructure that works "
            "today and scales responsibly tomorrow."
        ),
        "callout": "",
    },

    # --- BENGALI PITCH (8-14) ---
    {
        "order": 8,
        "slug": "bn-problem-patient-safety",
        "title": "১. মূল সমস্যা: ডাক্তারের চেম্বারের পর থেকেই কেন রোগীর নিরাপত্তা ঝুঁকিতে পড়ে",
        "body": (
            "প্রতিদিন লক্ষ লক্ষ রোগী হাতে লেখা প্রেসক্রিপশন, জটিল ল্যাব রিপোর্ট এবং ওষুধের পাতা নিয়ে হাসপাতাল থেকে "
            "বের হন, যা তারা পুরোপুরি পড়তে বা যাচাই করতে পারেন না।\n\n"
            "ব্যস্ত চিকিৎসাব্যবস্থায় ডাক্তাররা অনেক সময় প্রতি রোগীর জন্য মাত্র কয়েক মিনিট সময় পান। চেম্বার থেকে বের হওয়ার "
            "পর তিনটি বড় স্বাস্থ্যঝুঁকি তৈরি হয়:\n\n"
            "- **ওষুধ নিয়ে বিভ্রান্তি:** রোগীরা অনেক সময় খাওয়ার নিয়ম, ওষুধের কাজ বা ক্ষতিকর ড্রাগ ইন্টারঅ্যাকশন বুঝতে পারেন না।\n"
            "- **নকল ও মেয়াদোত্তীর্ণ ওষুধের ঝুঁকি:** সাধারণ পরিবার বা স্থানীয় ফার্মেসির পক্ষে সরকারি ডেটাবেসের সাথে মিলিয়ে দ্রুত ওষুধের প্যাকেট, ব্যাচ কোড বা রেজিস্ট্রেশন নম্বর যাচাই করার সহজ উপায় নেই।\n"
            "- **ভাষা ও পরিভাষার বাধা:** জটিল ইংরেজি মেডিকেল শব্দ সাধারণ মানুষের মধ্যে দুশ্চিন্তা তৈরি করে, ফলে তারা ডোজ বাদ দেন বা সঠিক সময়ে ফলো-আপ করেন না।\n\n"
            "MediGuard AI তৈরি করা হয়েছে জনস্বাস্থ্যের এই জরুরি শূন্যতা পূরণের জন্য, যাতে যেকোনো মানুষ কয়েক সেকেন্ডেই "
            "নির্ভরযোগ্য ও যাচাইকৃত তথ্য পেতে পারেন এবং চিকিৎসকের সহায়তা আরও কার্যকর হয়।"
        ),
        "callout": (
            "ডেলিভারি স্বচ্ছতা: MediGuard AI বর্তমানে https://mediguard-ai.equisaas-bd.com/ ঠিকানায় একটি লাইভ ওয়েব ও "
            "মোবাইল প্ল্যাটফর্ম হিসেবে কাজ করছে। হাসপাতালের ফিজিক্যাল বুথ এবং প্রাতিষ্ঠানিক ইন্টিগ্রেশন আমাদের পরবর্তী ধাপের পাইলট রোডম্যাপ।"
        ),
    },
    {
        "order": 9,
        "slug": "bn-solution-verified-clarity",
        "title": "২. সমাধান: চিকিৎসার স্থানেই নির্ভরযোগ্য ও সহজ ব্যাখ্যা",
        "body": (
            "MediGuard AI হলো একটি নিরাপত্তা-কেন্দ্রিক হেলথকেয়ার ইন্টেলিজেন্স প্ল্যাটফর্ম, যা সাধারণ রোগী, সরকারি ওষুধ "
            "রেজিস্ট্রি এবং স্বাস্থ্যসেবা প্রতিষ্ঠানকে একসূত্রে যুক্ত করে।\n\n"
            "**আজই যা লাইভ কাজ করছে:**\n\n"
            "- **তাৎক্ষণিক ওষুধ ও প্যাকেট যাচাইকরণ:** রোগীরা যেকোনো মোবাইল ব্রাউজারে ওষুধের পাতা, GS1 বারকোড বা নাম স্ক্যান করে বাংলাদেশের DGDA এবং যুক্তরাষ্ট্রের openFDA/NDC রেজিস্ট্রির সাথে সত্যতা যাচাই করতে পারেন।\n"
            "- **সোর্স-ভিত্তিক সহজ ব্যাখ্যা:** জটিল মেডিকেল লেবেল ও প্রেসক্রিপশনকে সহজ ভাষায় অনুবাদ করে ওষুধের কাজ, খাওয়ার নির্দেশনা এবং চিকিৎসকের পরামর্শ প্রয়োজন এমন সম্ভাব্য সতর্কতা তুলে ধরে।\n"
            "- **অনিবন্ধিত ওষুধ শনাক্তকরণ:** অনুমান করার বদলে স্পষ্ট ব্যাজ (Verified, Mismatch বা Unregistered) দেখায়, যাতে রোগীরা দ্রুত সন্দেহজনক বা অনিবন্ধিত ওষুধ চিনতে পারেন।\n\n"
            "**পরবর্তী ধাপের ভিশন — ঝামেলামুক্ত হসপিটাল ইনফরমেশন বুথ:**\n"
            "বয়স্ক বা মানসিক চাপে থাকা রোগীদের অ্যাপ ডাউনলোডের ঝামেলা দূর করতে আমাদের পাইলট রোডম্যাপে হাসপাতালের OPD ও ফার্মেসি "
            "করিডোরে কমপ্যাক্ট MediGuard AI বুথ স্থাপনের পরিকল্পনা রয়েছে। সেখানে প্রেসক্রিপশন বা রিপোর্ট স্ক্যান করলেই রোগী "
            "বাংলা-ইংরেজি সহজ সারাংশ এবং ডাক্তারকে জিজ্ঞাসা করার মতো প্রয়োজনীয় প্রশ্ন পাবেন।"
        ),
        "callout": "",
    },
    {
        "order": 10,
        "slug": "bn-safe-by-design",
        "title": "৩. নকশাগত নিরাপত্তা: জিরো-হ্যালুসিনেশন এআই আর্কিটেকচার",
        "body": (
            "সাধারণ এআই চ্যাটবট স্বাস্থ্যসেবায় ঝুঁকিপূর্ণ, কারণ সঠিক উত্তর না জানলেও তারা আত্মবিশ্বাসের সাথে অনুমান করে। "
            "MediGuard AI তৈরি করা হয়েছে অনুমান সম্পূর্ণ বন্ধ করার জন্য।\n\n"
            "- **আগে যাচাইকরণ, পরে এআই:** এলএলএম কোনো উত্তর তৈরি করার আগেই নির্ধারিত Python নিয়ম এবং MCP টুলগুলো GS1 বারকোড (GTIN, ব্যাচ, মেয়াদ) ও DAR/NDC নম্বর সরকারি ডেটাবেসের সাথে মিলিয়ে নেয়।\n"
            "- **Corrective RAG (CRAG) সুরক্ষা:** প্রতিটি তথ্য অবশ্যই যাচাইকৃত `[DGDA-DAR]` অথবা `[openFDA-NDC]` সোর্স উল্লেখ করতে হবে। কোনো ওষুধ নিশ্চিত না হলে সিস্টেম উত্তর দেওয়া বন্ধ করে স্পষ্ট সতর্কবার্তা দেখায়।\n"
            "- **নন-ডায়াগনস্টিক সীমারেখা:** MediGuard AI কখনোই রোগ নির্ণয় বা চিকিৎসা প্রেসক্রাইব করে না। এটি কেবল যাচাইকৃত তথ্য সহজভাবে বোঝায় এবং চিকিৎসকের সাথে নিরাপদ আলোচনায় সাহায্য করে।\n"
            "- **প্রাইভেসি-ফার্স্ট প্রক্রিয়াকরণ:** ওষুধের প্যাকেটের ছবি কেবল অস্থায়ী মেমোরিতে প্রক্রিয়া করা হয়। কোনো ব্যবহারকারীর ছবি বা ব্যক্তিগত মেডিকেল রেকর্ড সংরক্ষণ করা হয় না।"
        ),
        "callout": "",
    },
    {
        "order": 11,
        "slug": "bn-ai-native-dual-market",
        "title": "৪. এআই-নেটিভ উদ্ভাবন ও ডুয়াল-মার্কেট ডেটা ইঞ্জিনিয়ারিং",
        "body": (
            "MediGuard AI সাধারণ মোবাইল নেটওয়ার্কেও দ্রুত এবং নির্ভুলভাবে কাজ করার জন্য আধুনিক সিস্টেম ইঞ্জিনিয়ারিং ব্যবহার করেছে:\n\n"
            "- **ডুয়াল-মার্কেট রেগুলেটরি ডেটাবেস:** বাংলাদেশের DGDA এবং যুক্তরাষ্ট্রের openFDA/NDC থেকে প্রায় ৫০,০০০ ওষুধের রেকর্ড PostgreSQL ও pgvector-এ একীভূত করা হয়েছে, যা ৫০ মিলিসেকেন্ডের কমে নির্ভুল সার্চ ও সেমান্টিক ম্যাচিং দেয়।\n"
            "- **স্তরভিত্তিক এআই মডেল:** দ্রুত OCR ও বাংলা-ইংরেজি ফোনেটিক নাম ঠিক করতে Gemini 2.5 Flash এবং জটিল যাচাইকরণ ও সোর্স-লকড সারাংশের জন্য Gemini 2.5 Pro ব্যবহৃত হয়। পাশাপাশি অফলাইন প্রাইভেসি পরীক্ষার জন্য স্থানীয় Ollama/GGUF মডেল বেঞ্চমার্ক করা হয়েছে।\n"
            "- **৬০%-এর বেশি টোকেন সাশ্রয়:** ফিল্ড প্রুনিং, Gemini Context Caching, সেমান্টিক ডিডুপ্লিকেশন, স্ট্রিক্ট JSON স্কিমা (Pydantic ও Zod) এবং PostgreSQL ক্যাশিংয়ের মাধ্যমে খরচ ও লেটেন্সি কমানো হয়েছে।\n"
            "- **মডুলার MCP অবকাঠামো:** ৫টি কাস্টম Python FastMCP সার্ভার (regulatory, gs1-scanner, citation-guard, interaction এবং ocr-normalizer) সিস্টেমকে মডেল-নিরপেক্ষ ও সম্প্রসারণযোগ্য রেখেছে।\n"
            "- **৫০-কেস রিগ্রেশন টেস্টিং:** প্রতিটি প্রম্পট ভার্সন (v1–v4) ঝাপসা স্ক্যান, কাছাকাছি নামের ওষুধ, মেয়াদোত্তীর্ণ ব্যাচ এবং নকল ওষুধের ৫০টি কঠিন কেসে পরীক্ষা করা হয়েছে।"
        ),
        "callout": "",
    },
    {
        "order": 12,
        "slug": "bn-shared-public-health",
        "title": "৫. সামগ্রিক জনস্বাস্থ্য প্রভাব: পুরো চিকিৎসাব্যবস্থার উপকার",
        "body": (
            "MediGuard AI এমনভাবে তৈরি যাতে স্বাস্থ্যসেবার প্রতিটি পক্ষ নৈতিকভাবে উপকৃত হয়:\n\n"
            "- **রোগী ও পরিবারের জন্য:** প্রেসক্রিপশন ও রিপোর্ট নিয়ে ভীতি দূর হয়, নকল বা মেয়াদোত্তীর্ণ ওষুধ থেকে সুরক্ষা মেলে এবং বাংলা-ইংরেজি ভাষার বাধা কাটে।\n"
            "- **ডাক্তার, নার্স ও ফার্মাসিস্টদের জন্য:** কাউন্টারে বারবার একই সাধারণ প্রশ্নের চাপ কমে, রোগীর সঠিক ওষুধ সেবন নিশ্চিত হয় এবং চিকিৎসকেরা জটিল রোগীর যত্নে বেশি সময় দিতে পারেন।\n"
            "- **হাসপাতাল ও ক্লিনিকের জন্য:** রোগীর আস্থা বাড়ে, ফলো-আপ ও চিকিৎসার ধারাবাহিকতা উন্নত হয় এবং আধুনিক ও স্বচ্ছ স্বাস্থ্যসেবার মান প্রতিষ্ঠিত হয়।\n"
            "- **নিয়ন্ত্রক সংস্থা ও ওষুধ কোম্পানির জন্য:** MCP-ভিত্তিক এই কাঠামোয় ভবিষ্যতে সরাসরি সিরিয়ালাইজড GS1 ব্যাচ যাচাইকরণ যুক্ত করে দেশব্যাপী নকল ওষুধ প্রতিরোধ করা সম্ভব।"
        ),
        "callout": "",
    },
    {
        "order": 13,
        "slug": "bn-ethical-sustainability",
        "title": "৬. নৈতিক টেকসই মডেল ও বৈশ্বিক সম্প্রসারণযোগ্যতা",
        "body": (
            "রোগীদের ওপর কোনো ফি, বিজ্ঞাপন বা ডেটা বিক্রির চাপ না রেখেই MediGuard AI একটি স্বচ্ছ B2B হেলথকেয়ার "
            "ইনফ্রাস্ট্রাকচার মডেলে পরিচালিত হবে:\n\n"
            "- **রোগীদের জন্য বিনামূল্যে সেবা:** সাধারণ রোগীরা মূল ওষুধ যাচাইকরণ ও সহজ ব্যাখ্যা বিনামূল্যে ব্যবহার করতে পারবেন।\n"
            "- **প্রাতিষ্ঠানিক SaaS লাইসেন্সিং:** হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক সেন্টারগুলো হোস্টেড এআই সেবা, নিয়মিত ডেটা আপডেট এবং সাপোর্টের জন্য সাবস্ক্রিপশন নেবে।\n"
            "- **হসপিটাল ইনফরমেশন বুথ:** হাসপাতালগুলো OPD ও ফার্মেসি লবির জন্য কমপ্যাক্ট MediGuard AI বুথ ক্রয় বা লিজ নিতে পারবে।\n"
            "- **এন্টারপ্রাইজ ও ফার্মা ইন্টিগ্রেশন:** API এবং MCP-এর মাধ্যমে বিদ্যমান Hospital Management System (HMS) ও অনুমোদিত ফার্মেসি নেটওয়ার্কের সাথে সংযুক্তি।\n\n"
            "প্ল্যাটফর্মটি শুরু থেকেই ডুয়াল-মার্কেট (বাংলাদেশ DGDA + যুক্তরাষ্ট্র openFDA) হওয়ায় একই ইঞ্জিনে দক্ষিণ এশিয়া ও "
            "বিশ্ববাজারের অন্যান্য দেশের ড্রাগ রেজিস্ট্রি সহজেই যুক্ত করা যাবে।"
        ),
        "callout": "",
    },
    {
        "order": 14,
        "slug": "bn-validation-roadmap",
        "title": "৭. পাইলট রোডম্যাপ ও চূড়ান্ত ভিশন",
        "body": (
            "স্বাস্থ্যসেবা এআই-এর প্রতি আস্থা তৈরি হয় প্রমাণিত ফলাফলের মাধ্যমে, অতিরঞ্জিত দাবিতে নয়। আমাদের বাস্তবায়ন "
            "পরিকল্পনা তিনটি সুস্পষ্ট ধাপে বিভক্ত:\n\n"
            "- **ধাপ ১ — লাইভ প্ল্যাটফর্ম ও কমিউনিটি যাচাইকরণ (চলমান):** https://mediguard-ai.equisaas-bd.com/ প্ল্যাটফর্মে ৫০,০০০ ওষুধের ডেটাবেস ও বাংলা-ইংরেজি OCR নির্ভুলতা বাস্তব ফিডব্যাকের মাধ্যমে আরও সমৃদ্ধ করা।\n"
            "- **ধাপ ২ — একক-হাসপাতাল সেফটি পাইলট (৬০–৯০ দিন):** একটি অংশীদার হাসপাতালের OPD লবিতে ১–২টি MediGuard AI বুথ স্থাপন করে রোগীর বোঝার মান, স্ক্যান নির্ভুলতা এবং স্টাফদের সময় সাশ্রয় পরিমাপ করা।\n"
            "- **ধাপ ৩ — বহু-প্রতিষ্ঠান ও আঞ্চলিক সম্প্রসারণ:** হাসপাতাল সিস্টেম, ফার্মেসি নেটওয়ার্ক এবং সিরিয়ালাইজড ব্যাচ রেজিস্ট্রির সাথে যুক্ত হয়ে বাংলাদেশ থেকে বিশ্বমানের নিরাপদ হেলথকেয়ার ইনফ্রাস্ট্রাকচার গড়ে তোলা।\n\n"
            "নিজের ওষুধ ও চিকিৎসা বোঝা কখনোই কেবল বিশেষ সুবিধাপ্রাপ্ত মানুষের অধিকার হওয়া উচিত নয়। MediGuard AI প্রতিটি "
            "প্রেসক্রিপশন, ওষুধের পাতা এবং ল্যাব রিপোর্টকে যাচাইকৃত ও মানবিক স্পষ্টতায় রূপান্তর করে, যা আজই কাজ করে এবং "
            "আগামীকাল দায়িত্বশীলভাবে বিশ্বজুড়ে ছড়িয়ে পড়তে প্রস্তুত।"
        ),
        "callout": "",
    },
]


def seed_docs_defaults() -> tuple[int, int]:
    """Idempotently seed DocsSettings and PitchSection rows without overwriting edits."""
    DocsSettings.get_solo()
    created_count = 0
    existing_count = 0
    for item in SEED_PITCH_SECTIONS:
        _, created = PitchSection.objects.get_or_create(
            slug=item["slug"],
            defaults={
                "order": item["order"],
                "title": item["title"],
                "body": item["body"],
                "callout": item["callout"],
                "is_active": True,
            },
        )
        if created:
            created_count += 1
        else:
            existing_count += 1
    return created_count, existing_count

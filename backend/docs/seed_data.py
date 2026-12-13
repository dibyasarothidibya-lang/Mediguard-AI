from .models import DocsSettings, PitchSection

SEED_PITCH_SECTIONS = [
    # --- ENGLISH PITCH (1-7) ---
    {
        "order": 1,
        "slug": "executive-thesis",
        "title": "1. Executive Thesis: Solving Healthcare's Largest Silent Revenue Leak",
        "body": (
            "Private hospitals invest heavily in doctors, diagnostic machinery, and real estate, "
            "yet lose a massive share of earned revenue the moment a patient walks out of the "
            "consultation room confused.\n\n"
            "When patients do not understand why a blood panel was ordered, what a prescribed drug "
            "actually does, or what a lab report means, they delay tests, abandon prescriptions, buy "
            "cheaper substitutes outside the hospital, or switch to a competing facility for a second "
            "opinion. Every confused patient represents immediate revenue leakage across diagnostics, "
            "pharmacy, follow-ups, and high-margin procedures.\n\n"
            "MediGuard AI is an intelligent healthcare infrastructure platform built to eliminate that "
            "leakage at the point of care. By placing zero-friction AI information booths inside hospital "
            "corridors, MediGuard AI translates prescriptions and diagnostic reports into clear, structured "
            "guidance, converting patient uncertainty into immediate institutional trust, higher service "
            "utilization, and measurable revenue growth."
        ),
        "callout": (
            "Deployment Transparency: The currently deployed MediGuard AI platform is a working "
            "demonstration of the core AI and document-intelligence engine. The hospital-integrated "
            "booth network, pharmacy/lab hooks, and enterprise integrations detailed below represent "
            "the proposed commercial product and pilot roadmap."
        ),
    },
    {
        "order": 2,
        "slug": "the-product-hospital-booths",
        "title": "2. The Product: Zero-Friction Intelligent Hospital Booths",
        "body": (
            "Mobile healthcare apps fail in hospital settings because patients resist downloading "
            "software, creating accounts, and typing data while stressed. MediGuard AI eliminates "
            "adoption friction by putting the intelligence directly inside the hospital's physical footprint.\n\n"
            "A compact, self-service MediGuard AI Booth (touchscreen display, high-speed document scanner, "
            "secure connectivity, and privacy-first processing) operates in OPD waiting rooms, diagnostic "
            "wings, and pharmacy lobbies to deliver three core functions:\n\n"
            "1. **Prescription Intelligence:** Scans handwritten or printed prescriptions via OCR and AI "
            "extraction to clearly explain each medicine, dosage schedule, intended purpose, and flagged "
            "interaction warnings requiring clinical review.\n"
            "2. **Diagnostic Report Translation:** Processes blood tests, pathology sheets, and imaging "
            "reports to convert dense clinical jargon into plain-language explanations of what each marker "
            "measures and which values require follow-up.\n"
            "3. **Guided Care Summaries:** Generates a structured patient summary detailing why recommended "
            "tests matter, how prescribed medications fit the treatment plan, and what questions to bring "
            "back to their hospital doctor, strictly complementing clinicians, never replacing them."
        ),
        "callout": "",
    },
    {
        "order": 3,
        "slug": "sector-revenue-expansion",
        "title": "3. Sector-by-Sector Revenue Expansion Engine",
        "body": (
            "MediGuard AI is not a cost-center amenity; it is a cross-departmental revenue multiplier. "
            "Below is how the platform expands top-line revenue and operating margins across every major "
            "profit center of a for-profit hospital.\n\n"
            "**SECTOR 1: DIAGNOSTICS, PATHOLOGY & IMAGING LABS**\n"
            "- **Claim:** MediGuard AI directly increases diagnostic lab revenue by converting unfulfilled doctor test orders into completed in-house bookings.\n"
            "- **Explanation:** Diagnostics and imaging typically carry some of the highest gross margins in a private hospital. However, a large percentage of patients walk out without completing recommended tests because they perceive them as optional, overly expensive, or unexplained. By scanning the consultation sheet at the booth immediately after leaving the doctor's office, the patient receives a clear, objective breakdown of why the test is clinically relevant and what risks it rules out, removing hesitation before the patient exits the building.\n"
            "- **Illustrative Example:** Suppose a mid-sized private hospital sees 400 OPD patients daily, and 150 receive lab or imaging referrals averaging $45 per order. Currently, 30% (45 patients/day) delay the test or visit an external discount lab. If MediGuard AI clarifies the clinical necessity on-site and recaptures just one-third of that leakage (15 patients/day), the lab generates an extra $675/day, over $246,000 in incremental annual diagnostic revenue from a single facility without hiring a single extra doctor.\n"
            "- **Conclusion:** Explaining the \"why\" behind clinical orders turns passive paper referrals into immediate, high-margin diagnostic throughput.\n\n"
            "**SECTOR 2: IN-HOUSE HOSPITAL PHARMACY & RETAIL DISPENSING**\n"
            "- **Claim:** MediGuard AI significantly lifts in-house pharmacy capture rates and recurring refill revenue by bridging the gap between the consultation room and the dispensing counter.\n"
            "- **Explanation:** Hospital pharmacies lose substantial revenue when patients leave the premises to shop around, drop secondary medications they don't understand, or fail to complete multi-month regimens. When MediGuard AI explains every line item on a prescription and integrates with the hospital's live pharmacy inventory, patients immediately see why each medication matters and can route directly to the in-house counter with zero confusion.\n"
            "- **Illustrative Example:** Consider a patient prescribed a four-drug regimen totaling $60. Unsure why two supportive medications were included, the patient skips them or buys only half the course at a street pharmacy. After scanning the prescription at the MediGuard AI booth, the patient understands how each drug prevents side effects and supports recovery, and sees instant availability at the hospital's ground-floor pharmacy. Capturing just 25 additional full prescriptions per day at $50 average ticket size adds $1,250/day, or $456,250 annually in direct pharmacy revenue.\n"
            "- **Conclusion:** Informed patients buy complete prescriptions, fill them on-site, and return for refills, transforming the pharmacy from a convenience counter into a high-conversion profit engine.\n\n"
            "**SECTOR 3: OUT-PATIENT DEPARTMENT (OPD) & SPECIALIST CONSULTATIONS**\n"
            "- **Claim:** MediGuard AI boosts OPD revenue by increasing patient retention, driving repeat follow-up visits, and cutting patient churn to competing hospitals.\n"
            "- **Explanation:** Acquiring a new patient through marketing is expensive; retaining an existing patient is pure margin. Patients frequently abandon a hospital after one visit because a rushed 7-minute consultation left them feeling unheard or confused by their lab results. MediGuard AI extends the patient's care experience after the appointment, explicitly highlighting which abnormal values warrant a scheduled follow-up and preparing the patient with focused questions for their next visit.\n"
            "- **Illustrative Example:** A patient receives a blood panel showing borderline HbA1c and elevated cholesterol. Without plain-language interpretation, they ignore the sheet until symptoms worsen months later, or take the report to a rival clinic. MediGuard AI flags the elevated markers clearly, explains their long-term significance, and encourages booking a follow-up with their existing specialist. Retaining just 10% more returning OPD patients across a 10,000-patient monthly base at a $20 consultation fee adds $20,000/month ($240,000/year) in consultation revenue alone, before counting secondary lab and pharmacy spend.\n"
            "- **Conclusion:** Clarity builds clinical trust, and clinical trust locks in repeat OPD volume at zero additional customer acquisition cost.\n\n"
            "**SECTOR 4: IN-PATIENT DEPARTMENT (IPD), ELECTIVE PROCEDURES & CHRONIC CARE**\n"
            "- **Claim:** MediGuard AI accelerates high-ticket revenue by improving patient confidence in long-term chronic care plans and recommended medical procedures.\n"
            "- **Explanation:** The highest-value revenue streams in any for-profit hospital are chronic disease management (cardiology, endocrinology, oncology, nephrology) and elective surgeries or procedures. Because these commitments are expensive and intimidating, patients often stall in decision paralysis or seek competing opinions. By demystifying diagnostic progression and longitudinal reports over multiple visits, MediGuard AI equips patients and their families to understand their condition clearly and proceed confidently with care inside the same hospital ecosystem.\n"
            "- **Illustrative Example:** A cardiology patient receives an echocardiogram and stress test report indicating a condition that requires specialist intervention. Confused by the technical terminology, the family hesitates and shops across three rival hospitals. When the booth translates the diagnostic findings into clear language and outlines structured questions for their surgeon, the family experiences unmatched transparency, builds trust in the institution, and schedules the $4,000 procedure in-house. Converting just 3 additional IPD/procedural cases per month generates $144,000/year in high-margin clinical revenue.\n"
            "- **Conclusion:** Reducing fear and informational friction directly increases patient lifetime value (LTV) across the hospital's most lucrative service lines.\n\n"
            "**SECTOR 5: CLINICAL & FRONT-DESK OPERATIONAL EFFICIENCY (MARGIN EXPANSION)**\n"
            "- **Claim:** MediGuard AI expands net operating profit by offloading repetitive, non-billable explanation work from doctors, nurses, and reception teams.\n"
            "- **Explanation:** Revenue growth means little if overhead scales at the same rate. In private hospitals, nurses, pharmacists, and front-desk staff spend hours every day answering basic, repetitive questions: \"What is this pill for?\", \"Do I take this before food?\", \"Is this lab value high?\" Automating first-line document explanation at self-service booths frees clinicians to focus on billable consultations and high-acuity care without expanding payroll.\n"
            "- **Illustrative Example:** If a busy OPD wing handles 300 daily patients and MediGuard AI saves an average of 3 minutes of repetitive clarification per patient across nursing and pharmacy counters, the hospital recovers 15 staff-hours every single day (over 5,400 hours/year). Meanwhile, doctors spend less time re-explaining basic terminology to returning patients, enabling even 2 extra billable consultations per doctor per shift across 15 specialists, generating $150,000+ in unlocked annual capacity while lowering burnout.\n"
            "- **Conclusion:** Automating routine patient education simultaneously increases billable clinician throughput and protects bottom-line EBITDA margins.\n\n"
            "**SECTOR 6: BRAND EQUITY, PRICING POWER & CORPORATE/INSURANCE PARTNERSHIPS**\n"
            "- **Claim:** MediGuard AI strengthens market differentiation, allowing the hospital to command premium pricing and win lucrative corporate and insurer contracts.\n"
            "- **Explanation:** Private healthcare is aggressively competitive, and clinical equipment alone is hard for patients to evaluate. A visible, modern AI intelligence layer inside the lobby immediately signals technological leadership, transparency, and patient-first care. Corporate HR buyers, health insurers, and affluent self-pay patients actively favor institutions that modernize the patient journey and improve treatment adherence.\n"
            "- **Illustrative Example:** When pitching an annual employee healthcare panel contract to a 2,000-employee corporation, two hospitals offer similar bed counts and lab equipment. The hospital equipped with MediGuard AI demonstrates a measurable patient-clarity infrastructure that improves medication adherence and reduces unnecessary repeat ER visits, winning the corporate contract worth $300,000+ in recurring annual volume and reinforcing premium brand positioning across the city.\n"
            "- **Conclusion:** Technological differentiation shifts the hospital out of price-based competition and into premium market leadership."
        ),
        "callout": "",
    },
    {
        "order": 4,
        "slug": "consolidated-pnl-impact",
        "title": "4. Consolidated Hospital P&L Impact Overview",
        "body": (
            "| Department | Leakage Fixed & Mechanism | P&L Impact |\n"
            "|---|---|---|\n"
            "| Diagnostics & Imaging | Fixes external lab leakage via on-site explanation of test necessity | Higher in-house test completion rate |\n"
            "| Hospital Pharmacy | Fixes partial fills and street-pharmacy leakage via drug-by-drug guidance and live inventory routing | Higher prescription capture & refill LTV |\n"
            "| OPD Consultations | Fixes post-visit confusion and churn via abnormal-value flags and follow-up prep | Lower churn & higher repeat visit rate |\n"
            "| IPD & Chronic Care | Fixes decision paralysis on major procedures via plain-language summaries for families | Higher conversion on high-margin care |\n"
            "| Operations & Staffing | Fixes non-billable Q&A overload via self-service document booths | Higher billable throughput & lower unit cost |\n"
            "| Corporate & Brand | Fixes price-only commodity competition via visible AI hospital infrastructure | Pricing power & B2B corporate contracts |"
        ),
        "callout": "",
    },
    {
        "order": 5,
        "slug": "commercial-monetization-model",
        "title": "5. Commercial Architecture & Monetization Model",
        "body": (
            "MediGuard AI is designed as a scalable B2B Healthcare Infrastructure business, generating "
            "predictable, recurring enterprise revenue rather than relying on low-retention consumer app subscriptions.\n\n"
            "1. **Booth Hardware Deployment (CapEx or Lease):** Hospitals purchase or lease compact, turnkey MediGuard AI kiosks engineered for high-traffic lobbies and low maintenance.\n"
            "2. **Recurring Enterprise SaaS Subscription:** Monthly or annual per-booth/per-branch licensing covering AI document processing, medical knowledge updates, uptime SLA, and analytics dashboards.\n"
            "3. **HMS, Lab & Pharmacy Integration Fees:** Custom enterprise integration linking MediGuard AI directly with the hospital's existing Hospital Management System (HMS), diagnostic booking engine, and pharmacy inventory.\n"
            "4. **Network-Wide Multi-Branch Expansion:** Once ROI is proven at a flagship branch, the identical software and hardware footprint scales rapidly across sister hospitals, affiliated diagnostic chains, and standalone clinics."
        ),
        "callout": "",
    },
    {
        "order": 6,
        "slug": "competitive-moat-scalability",
        "title": "6. Competitive Moat & Enterprise Scalability",
        "body": (
            "Standalone symptom-checker apps and generic chatbots cannot replicate what MediGuard AI builds inside a hospital:\n\n"
            "- **Point-of-Care Physical Presence:** Captures patients at the exact 5-minute window when purchasing decisions for labs, medicines, and follow-ups happen.\n"
            "- **End-to-End Document Intelligence Stack:** Combines prescription OCR, lab/imaging report parsing, drug interaction checks, natural-language summaries, and institutional routing in one unified workflow.\n"
            "- **Deep Institutional Lock-In:** Once integrated into a hospital group's pharmacy inventory, diagnostic catalog, and HMS workflows, MediGuard AI becomes embedded commercial infrastructure with high switching costs.\n"
            "- **Multi-Market Expansion Path:** The core engine scales beyond flagship private hospitals into diagnostic chains, specialty clinics, and retail pharmacy networks, creating a defensible path toward a large-scale regional and international healthcare infrastructure business."
        ),
        "callout": (
            "Note: Long-term enterprise scale represents our strategic ambition and market opportunity, "
            "to be validated step-by-step through pilot metrics rather than assumed in advance."
        ),
    },
    {
        "order": 7,
        "slug": "pilot-roadmap-investment",
        "title": "7. De-Risked Pilot Roadmap & Investment Proposition",
        "body": (
            "We do not ask a for-profit hospital board or investor to bet blindly on projections. We propose "
            "a disciplined, KPI-driven commercial rollout where the system proves its ROI inside one live facility before scaling.\n\n"
            "- **Phase 1 (Flagship Pilot):** Deploy 1-2 MediGuard AI booths in a high-traffic OPD/pharmacy lobby. Key CFO KPIs: Daily scan volume, patient satisfaction score, average interaction time.\n"
            "- **Phase 2 (Revenue Verification):** Measure lift across integrated departments over 60-90 days. Key CFO KPIs: In-house lab completion lift %, pharmacy capture rate lift %, 90-day OPD return rate.\n"
            "- **Phase 3 (Enterprise Scale):** Full HMS/pharmacy/lab integration and multi-branch network rollout. Key CFO KPIs: Net incremental revenue per booth, payback period, group-wide EBITDA lift.\n\n"
            "Private healthcare is entering an era where patient transparency is no longer just good ethics, "
            "it is the sharpest competitive lever on the balance sheet. MediGuard AI turns every prescription "
            "and lab report passing through your hospital into an engine for higher diagnostic utilization, "
            "stronger pharmacy capture, deeper patient loyalty, and leaner operations. The live demo proves "
            "the intelligence works today; the next step is deploying a single-hospital pilot to put measurable "
            "revenue growth on your P&L."
        ),
        "callout": "",
    },

    # --- BENGALI PITCH (8-14) ---
    {
        "order": 8,
        "slug": "bn-executive-thesis",
        "title": "১. মূল বাণিজ্যিক লক্ষ্য: স্বাস্থ্যসেবা খাতের সবচেয়ে বড় অদৃশ্য রাজস্ব ক্ষতি রোধ",
        "body": (
            "বেসরকারি হাসপাতালগুলো চিকিৎসক, আধুনিক ডায়াগনস্টিক যন্ত্রপাতি এবং অবকাঠামোতে বিশাল বিনিয়োগ করে, "
            "অথচ রোগী যখন চিকিৎসকের চেম্বার থেকে বিভ্রান্ত হয়ে বের হন, ঠিক তখনই অর্জিত আয়ের একটি বড় অংশ হাতছাড়া হয়ে যায়।\n\n"
            "রোগীরা যখন বুঝতে পারেন না কেন একটি রক্তের পরীক্ষা দেওয়া হয়েছে, প্রেসক্রিপশনের নির্দিষ্ট ওষুধটি ঠিক কী কাজ করে, "
            "অথবা ল্যাব রিপোর্টের মান কী নির্দেশ করে, তখন তারা টেস্ট করাতে গড়িমসি করেন, পুরো ওষুধ কেনেন না, হাসপাতালের বাইরে "
            "থেকে সস্তা বিকল্প কেনেন, কিংবা দ্বিতীয় মতামতের জন্য প্রতিদ্বন্দ্বী হাসপাতালে চলে যান। প্রতিটি বিভ্রান্ত রোগী মানেই "
            "ডায়াগনস্টিকস, ফার্মেসি, ফলো-আপ এবং উচ্চ-মার্জিন চিকিৎসার তাৎক্ষণিক রাজস্ব ক্ষতি।\n\n"
            "MediGuard AI হলো একটি বুদ্ধিমান স্বাস্থ্যসেবা অবকাঠামো প্ল্যাটফর্ম, যা চিকিৎসার স্থানেই (point of care) এই রাজস্ব "
            "ক্ষতি বন্ধ করার জন্য তৈরি। হাসপাতালের করিডোরে সহজে ব্যবহারযোগ্য AI তথ্য বুথ স্থাপনের মাধ্যমে MediGuard AI প্রেসক্রিপশন "
            "ও ডায়াগনস্টিক রিপোর্টকে সহজ, সুসংগঠিত ব্যাখ্যায় রূপান্তর করে, যা রোগীর অনিশ্চয়তাকে তাৎক্ষণিক প্রাতিষ্ঠানিক আস্থা, "
            "উচ্চতর সেবার ব্যবহার এবং পরিমাপযোগ্য আয় বৃদ্ধিতে পরিণত করে।"
        ),
        "callout": (
            "ডেলিভারি স্বচ্ছতা (Deployment Transparency): বর্তমানে লাইভ থাকা MediGuard AI প্ল্যাটফর্মটি আমাদের মূল AI এবং "
            "ডকুমেন্ট-ইন্টেলিজেন্স প্রযুক্তির একটি কার্যকর ডেমোনস্ট্রেশন। নিচে বর্ণিত হাসপাতাল-সমন্বিত বুথ নেটওয়ার্ক, ফার্মেসি/ল্যাব "
            "ইন্টিগ্রেশন এবং এন্টারপ্রাইজ সমাধানগুলো আমাদের প্রস্তাবিত বাণিজ্যিক পণ্য ও পাইলট রোডম্যাপ।"
        ),
    },
    {
        "order": 9,
        "slug": "bn-the-product",
        "title": "২. প্রস্তাবিত পণ্য: ঝামেলামুক্ত ইন্টেলিজেন্ট হসপিটাল বুথ",
        "body": (
            "হাসপাতালের পরিবেশে মোবাইল হেলথকেয়ার অ্যাপগুলো প্রায়ই ব্যর্থ হয়, কারণ মানসিক চাপে থাকা রোগীরা অ্যাপ ডাউনলোড করতে, "
            "অ্যাকাউন্ট খুলতে বা তথ্য টাইপ করতে চান না। MediGuard AI হাসপাতালের ভেতরেই সরাসরি প্রযুক্তির উপস্থিতি নিশ্চিত করে "
            "এই ব্যবহারগত বাধা দূর করে।\n\n"
            "একটি কমপ্যাক্ট, সেলফ-সার্ভিস MediGuard AI বুথ (টাচস্ক্রিন ডিসপ্লে, হাই-স্পিড ডকুমেন্ট স্ক্যানার, নিরাপদ কানেক্টিভিটি "
            "এবং প্রাইভেসি-ফার্স্ট প্রসেসিং) হাসপাতালের OPD ওয়েটিং রুম, ডায়াগনস্টিক উইং এবং ফার্মেসি লবিতে বসে তিনটি মূল সেবা প্রদান করে:\n\n"
            "১. **প্রেসক্রিপশন ইন্টেলিজেন্স:** OCR এবং AI-এর মাধ্যমে হাতে লেখা বা প্রিন্ট করা প্রেসক্রিপশন স্ক্যান করে প্রতিটি ওষুধের নাম, "
            "খাওয়ার নিয়ম, উদ্দেশ্য এবং চিকিৎসকের পর্যালোচনা প্রয়োজন এমন সম্ভাব্য ড্রাগ ইন্টারঅ্যাকশন সতর্কতা স্পষ্টভাবে ব্যাখ্যা করে।\n"
            "২. **ডায়াগনস্টিক রিপোর্ট সহজীকরণ:** রক্তের পরীক্ষা, প্যাথলজি শিট এবং ইমেজিং রিপোর্ট বিশ্লেষণ করে জটিল মেডিকেল পরিভাষাকে সাধারণ "
            "ভাষায় রূপান্তর করে, প্রতিটি প্যারামিটার কী নির্দেশ করে এবং কোন মানগুলোতে ফলো-আপ জরুরি তা স্পষ্ট করে।\n"
            "৩. **গাইডেড কেয়ার সামারি:** একটি সুসংগঠিত সারাংশ তৈরি করে যেখানে সুপারিশকৃত টেস্টের গুরুত্ব, চিকিৎসায় ওষুধের ভূমিকা এবং "
            "পরবর্তী ভিজিটে ডাক্তারকে জিজ্ঞাসা করার মতো প্রাসঙ্গিক প্রশ্নগুলো তুলে ধরা হয়। এটি চিকিৎসকদের বিকল্প নয়, বরং তাদের সহায়ক হিসেবে কাজ করে।"
        ),
        "callout": "",
    },
    {
        "order": 10,
        "slug": "bn-sector-revenue",
        "title": "৩. বিভাগভিত্তিক রাজস্ব বৃদ্ধির ইঞ্জিন (Sector-by-Sector Revenue Expansion)",
        "body": (
            "MediGuard AI কোনো সাধারণ ব্যয়বহুল সুবিধা নয়; এটি হাসপাতালের প্রতিটি বিভাগের জন্য একটি সমন্বিত আয় বৃদ্ধিকারী মাধ্যম। "
            "নিচে দেখানো হলো কীভাবে এটি একটি লাভজনক হাসপাতালের প্রতিটি প্রধান খাতে আয় ও মুনাফা বাড়ায়।\n\n"
            "**খাত ১: ডায়াগনস্টিকস, প্যাথলজি এবং ইমেজিং ল্যাব**\n"
            "- **দাবি (Claim):** চিকিৎসকের দেওয়া টেস্টের অর্ডারগুলোকে হাসপাতালের নিজস্ব ল্যাবে নিশ্চিত বুকিংয়ে রূপান্তর করে MediGuard AI সরাসরি ডায়াগনস্টিক আয় বৃদ্ধি করে।\n"
            "- **ব্যাখ্যা (Explanation):** বেসরকারি হাসপাতালের সবচেয়ে বেশি গ্রস মার্জিন আসে ডায়াগনস্টিকস ও ইমেজিং থেকে। কিন্তু বিপুলসংখ্যক রোগী সুপারিশকৃত টেস্টগুলো না করিয়েই চলে যান, কারণ তারা এগুলোকে অপ্রয়োজনীয়, ব্যয়বহুল বা অস্পষ্ট মনে করেন। ডাক্তারের চেম্বার থেকে বের হয়েই বুথে প্রেসক্রিপশন স্ক্যান করলে রোগী বুঝতে পারেন টেস্টটি কেন জরুরি এবং এটি কোন ঝুঁকি নির্ণয় করবে, ফলে হাসপাতাল ছাড়ার আগেই তার দ্বিধা কেটে যায়।\n"
            "- **দৃষ্টান্তমূলক উদাহরণ (Illustrative Example):** ধরুন, একটি মাঝারি মানের বেসরকারি হাসপাতালে প্রতিদিন ৪০০ জন OPD রোগী আসেন এবং ১৫০ জনকে গড়ে ৪৫ ডলারের ল্যাব বা ইমেজিং টেস্ট দেওয়া হয়। বর্তমানে ৩০% রোগী (দিনে ৪৫ জন) টেস্ট পিছিয়ে দেন বা বাইরের কম দামি ল্যাবে চলে যান। MediGuard AI যদি ঘটনাস্থলেই ক্লিনিক্যাল গুরুত্ব বোঝানোর মাধ্যমে এই ক্ষতির মাত্র এক-তৃতীয়াংশও (দিনে ১৫ জন) ধরে রাখতে পারে, তবে কোনো অতিরিক্ত ডাক্তার নিয়োগ ছাড়াই একটি শাখা থেকে দিনে অতিরিক্ত ৬৭৫ ডলার, অর্থাৎ বছরে ২,৪৬,০০০ ডলারের বেশি অতিরিক্ত ডায়াগনস্টিক আয় যুক্ত হবে।\n"
            "- **উপসংহার (Conclusion):** ক্লিনিক্যাল টেস্টের \"কেন\" স্পষ্টভাবে ব্যাখ্যা করলে কাগজের রেফারেল তাৎক্ষণিক উচ্চ-মার্জিন ল্যাব আয়ে পরিণত হয়।\n\n"
            "**খাত ২: হাসপাতালের নিজস্ব ফার্মেসি ও ওষুধ বিপণন**\n"
            "- **দাবি (Claim):** চিকিৎসকের চেম্বার ও ফার্মেসি কাউন্টারের মধ্যকার তথ্যের ব্যবধান দূর করে MediGuard AI ইন-হাউস ফার্মেসি বিক্রি এবং নিয়মিত রিফিল আয় ব্যাপকভাবে বৃদ্ধি করে।\n"
            "- **ব্যাখ্যা (Explanation):** রোগীরা যখন বাইরে গিয়ে ওষুধ খুঁজেন, না বোঝার কারণে সহায়ক ওষুধগুলো বাদ দেন, কিংবা দীর্ঘমেয়াদি কোর্স অসম্পূর্ণ রাখেন, তখন হাসপাতাল ফার্মেসি বড় অঙ্কের আয় হারায়। MediGuard AI যখন প্রেসক্রিপশনের প্রতিটি ওষুধের কাজ ব্যাখ্যা করে এবং হাসপাতালের লাইভ ফার্মেসি ইনভেন্টরির সাথে যুক্ত থাকে, তখন রোগী প্রতিটি ওষুধের গুরুত্ব বুঝে সরাসরি হাসপাতালের ফার্মেসি থেকেই পুরো ওষুধ কিনে নেন।\n"
            "- **দৃষ্টান্তমূলক উদাহরণ (Illustrative Example):** ধরুন একজন রোগীকে ৬০ ডলারের চারটি ওষুধের কোর্স দেওয়া হলো। দুটি সহায়ক ওষুধের কাজ না বুঝে তিনি সেগুলো বাদ দিলেন বা বাইরের দোকান থেকে অর্ধেক কোর্স কিনলেন। MediGuard AI বুথে স্ক্যান করার পর রোগী বুঝতে পারলেন প্রতিটি ওষুধ কীভাবে পার্শ্বপ্রতিক্রিয়া কমায় ও সুস্থতা দ্রুত করে এবং নিচতলার ফার্মেসিতেই তাৎক্ষণিক প্রাপ্যতা দেখলেন। এভাবে দিনে মাত্র ২৫টি অতিরিক্ত পূর্ণ প্রেসক্রিপশন (গড়ে ৫০ ডলার করে) ধরে রাখলে দিনে ১,২৫০ ডলার, অর্থাৎ বছরে ৪,৫৬,২৫০ ডলার সরাসরি ফার্মেসি আয় বাড়বে।\n"
            "- **উপসংহার (Conclusion):** সচেতন রোগীরা সম্পূর্ণ প্রেসক্রিপশন কেনেন, হাসপাতালের ভেতর থেকেই সংগ্রহ করেন এবং রিফিলের জন্য ফিরে আসেন, যা ফার্মেসিকে একটি উচ্চ-রূপান্তরশীল মুনাফার উৎসে পরিণত করে।\n\n"
            "**খাত ৩: আউট-পেশেন্ট ডিপার্টমেন্ট (OPD) ও বিশেষজ্ঞ কনসালটেশন**\n"
            "- **দাবি (Claim):** রোগী ধরে রাখার হার (retention) বৃদ্ধি, নিয়মিত ফলো-আপ ভিজিট নিশ্চিতকরণ এবং প্রতিদ্বন্দ্বী হাসপাতালে রোগী চলে যাওয়া কমিয়ে MediGuard AI OPD আয় বাড়ায়।\n"
            "- **ব্যাখ্যা (Explanation):** মার্কেটিংয়ের মাধ্যমে নতুন রোগী আনা ব্যয়বহুল, কিন্তু পুরোনো রোগী ধরে রাখা সরাসরি মুনাফা বাড়ায়। ব্যস্ত সময়ে সংক্ষিপ্ত কনসালটেশনের পর রোগীরা অনেক সময় অবহেলিত বা রিপোর্ট নিয়ে বিভ্রান্ত বোধ করে হাসপাতাল পরিবর্তন করেন। MediGuard AI কনসালটেশনের পরও রোগীকে সহায়তা দিয়ে যায়, অস্বাভাবিক রিপোর্টগুলো স্পষ্টভাবে চিহ্নিত করে এবং পরবর্তী ফলো-আপের জন্য প্রয়োজনীয় প্রশ্ন তৈরি করে দেয়।\n"
            "- **দৃষ্টান্তমূলক উদাহরণ (Illustrative Example):** একজন রোগীর রক্তের রিপোর্টে বর্ডারলাইন HbA1c এবং উচ্চ কোলেস্টেরল ধরা পড়ল। সহজ ব্যাখ্যা না পাওয়ায় তিনি বিষয়টি এড়িয়ে গেলেন অথবা অন্য ক্লিনিকে চলে গেলেন। MediGuard AI ঝুঁকিপূর্ণ মানগুলো স্পষ্টভাবে তুলে ধরে দীর্ঘমেয়াদি গুরুত্ব ব্যাখ্যা করে এবং একই বিশেষজ্ঞের কাছে ফলো-আপ বুকিংয়ে উৎসাহিত করে। মাসে ১০,০০০ রোগীর ভিত্তি থেকে মাত্র ১০% অতিরিক্ত ফলো-আপ রোগী (২০ ডলার ভিজিট ফি হিসেবে) ধরে রাখতে পারলেই শুধু কনসালটেশন থেকেই মাসে ২০,০০০ ডলার (বছরে ২,৪০,০০০ ডলার) অতিরিক্ত আয় হবে, ল্যাব ও ফার্মেসি আয় এর বাইরে।\n"
            "- **উপসংহার (Conclusion):** তথ্যের স্বচ্ছতা ক্লিনিক্যাল আস্থা তৈরি করে, আর আস্থা কোনো অতিরিক্ত মার্কেটিং খরচ ছাড়াই নিয়মিত OPD আয় নিশ্চিত করে।\n\n"
            "**খাত ৪: ইন-পেশেন্ট ডিপার্টমেন্ট (IPD), সার্জারি এবং ক্রনিক কেয়ার**\n"
            "- **দাবি (Claim):** দীর্ঘমেয়াদি চিকিৎসা পরিকল্পনা ও বড় মেডিকেল প্রসিডিউরের প্রতি রোগী ও পরিবারের আস্থা বাড়িয়ে MediGuard AI উচ্চ-মূল্যের রাজস্ব প্রবাহ ত্বরান্বিত করে।\n"
            "- **ব্যাখ্যা (Explanation):** যেকোনো লাভজনক হাসপাতালের সর্বোচ্চ আয় আসে ক্রনিক রোগের চিকিৎসা (কার্ডিওলজি, এন্ডোক্রাইনোলজি, অনকোলজি, নেফ্রোলজি) এবং সার্জারি বা প্রসিডিউর থেকে। এসব সিদ্ধান্ত ব্যয়বহুল ও ভীতিকর হওয়ায় রোগীরা প্রায়ই সিদ্ধান্তহীনতায় ভোগেন এবং একাধিক হাসপাতালে ঘোরেন। একাধিক ভিজিটের রিপোর্ট ও রোগের অগ্রগতি সহজ ভাষায় ব্যাখ্যা করে MediGuard AI রোগী ও পরিবারকে আত্মবিশ্বাসের সাথে একই হাসপাতালে চিকিৎসা চালিয়ে যেতে সাহায্য করে।\n"
            "- **দৃষ্টান্তমূলক উদাহরণ (Illustrative Example):** একজন হৃদরোগীর ইকোকার্ডিওগ্রাম ও স্ট্রেস টেস্ট রিপোর্টে বিশেষজ্ঞ ইন্টারভেনশনের প্রয়োজন দেখা দিল। জটিল পরিভাষায় বিভ্রান্ত হয়ে পরিবারটি তিনটি প্রতিদ্বন্দ্বী হাসপাতালে ছোটাছুটি শুরু করল। কিন্তু বুথে রিপোর্টের স্বচ্ছ ব্যাখ্যা এবং সার্জনের জন্য সুনির্দিষ্ট প্রশ্নাবলি পাওয়ার পর পরিবারটি হাসপাতালের প্রতি পূর্ণ আস্থা পেল এবং ৪,০০০ ডলারের প্রসিডিউরটি সেখানেই নির্ধারণ করল। মাসে মাত্র ৩টি অতিরিক্ত IPD/প্রসিডিউর কেস নিশ্চিত হলেই বছরে ১,৪৪,০০০ ডলারের উচ্চ-মার্জিন আয় যুক্ত হয়।\n"
            "- **উপসংহার (Conclusion):** ভয় ও তথ্যের জটিলতা দূর করলে হাসপাতালের সবচেয়ে লাভজনক সেবাগুলোতে রোগীর লাইফটাইম ভ্যালু (LTV) সরাসরি বৃদ্ধি পায়।\n\n"
            "**খাত ৫: ক্লিনিক্যাল ও ফ্রন্ট-ডেস্ক অপারেশনাল দক্ষতা (মার্জিন বৃদ্ধি)**\n"
            "- **দাবি (Claim):** ডাক্তার, নার্স ও রিসেপশন কর্মীদের ওপর থেকে একই ধরনের সাধারণ ব্যাখ্যার বাড়তি চাপ সরিয়ে নিয়ে MediGuard AI নিট অপারেটিং মুনাফা বৃদ্ধি করে।\n"
            "- **ব্যাখ্যা (Explanation):** আয় বাড়ার সাথে সাথে যদি পরিচালন ব্যয়ও একই হারে বাড়ে, তবে প্রকৃত লাভ সীমিত থাকে। বেসরকারি হাসপাতালে নার্স, ফার্মাসিস্ট ও ফ্রন্ট-ডেস্ক কর্মীদের প্রতিদিন ঘণ্টার পর ঘণ্টা একই সাধারণ প্রশ্নের উত্তর দিতে হয়, যেমন \"এই ট্যাবলেট কিসের?\", \"খাওয়ার আগে না পরে খাব?\", \"রিপোর্টের এই মান কি বেশি?\" সেলফ-সার্ভিস বুথে প্রথম স্তরের ব্যাখ্যা স্বয়ংক্রিয় করলে চিকিৎসক ও কর্মীরা অতিরিক্ত বেতন-ব্যয় ছাড়াই বিলযোগ্য সেবা ও জটিল রোগীর যত্নে মনোযোগ দিতে পারেন।\n"
            "- **দৃষ্টান্তমূলক উদাহরণ (Illustrative Example):** একটি ব্যস্ত OPD উইংয়ে দিনে ৩০০ রোগী এলে এবং MediGuard AI নার্সিং ও ফার্মেসি কাউন্টারে প্রতি রোগীতে গড়ে মাত্র ৩ মিনিট সময় সাশ্রয় করলে হাসপাতাল প্রতিদিন ১৫ কর্মঘণ্টা (বছরে ৫,৪০০+ ঘণ্টা) সাশ্রয় করবে। পাশাপাশি ডাক্তাররা মৌলিক পরিভাষা বোঝাতে কম সময় ব্যয় করায় ১৫ জন বিশেষজ্ঞ প্রতি শিফটে মাত্র ২টি অতিরিক্ত বিলযোগ্য কনসালটেশন নিতে পারলেই বছরে ১,৫০,০০০+ ডলারের অতিরিক্ত কর্মক্ষমতা (capacity) তৈরি হয় এবং কর্মীদের ক্লান্তি কমে।\n"
            "- **উপসংহার (Conclusion):** রুটিন রোগী-শিক্ষা স্বয়ংক্রিয় করলে একই সাথে বিলযোগ্য সেবা বাড়ে এবং হাসপাতালের EBITDA মার্জিন সুরক্ষিত থাকে।\n\n"
            "**খাত ৬: ব্র্যান্ড ইক্যুইটি, প্রাইসিং পাওয়ার এবং কর্পোরেট/ইন্স্যুরেন্স পার্টনারশিপ**\n"
            "- **দাবি (Claim):** বাজারে সুস্পষ্ট প্রযুক্তিগত স্বাতন্ত্র্য তৈরি করে MediGuard AI হাসপাতালকে প্রিমিয়াম মূল্য নির্ধারণ এবং লাভজনক কর্পোরেট ও ইন্স্যুরেন্স চুক্তি অর্জনে সহায়তা করে।\n"
            "- **ব্যাখ্যা (Explanation):** বেসরকারি স্বাস্থ্যসেবা বাজারে প্রতিযোগিতা অত্যন্ত তীব্র, আর সাধারণ রোগীদের পক্ষে ক্লিনিক্যাল যন্ত্রপাতির মান বিচার করা কঠিন। হাসপাতালের লবিতে আধুনিক AI ইন্টেলিজেন্স বুথের দৃশ্যমান উপস্থিতি তাৎক্ষণিকভাবে প্রযুক্তিগত নেতৃত্ব, স্বচ্ছতা এবং রোগীবান্ধব মানসিকতার বার্তা দেয়। কর্পোরেট HR, হেলথ ইন্স্যুরেন্স কোম্পানি এবং সচ্ছল রোগীরা এমন আধুনিক প্রতিষ্ঠানকেই অগ্রাধিকার দেন।\n"
            "- **দৃষ্টান্তমূলক উদাহরণ (Illustrative Example):** ২,০০০ কর্মীর একটি কর্পোরেট প্রতিষ্ঠানের বার্ষিক হেলথকেয়ার প্যানেল চুক্তির জন্য দুটি সমমানের হাসপাতাল প্রস্তাব দিল। MediGuard AI-সমৃদ্ধ হাসপাতালটি প্রমাণ করতে পারল যে তাদের আধুনিক রোগী-সহায়তা অবকাঠামো ওষুধের সঠিক ব্যবহার বাড়ায় এবং অপ্রয়োজনীয় ইমার্জেন্সি ভিজিট কমায়, ফলে হাসপাতালটি বছরে ৩,০০,০০০+ ডলারের কর্পোরেট চুক্তি জিতে নেয় এবং শহরে প্রিমিয়াম ব্র্যান্ড হিসেবে প্রতিষ্ঠিত হয়।\n"
            "- **উপসংহার (Conclusion):** প্রযুক্তিগত স্বাতন্ত্র্য হাসপাতালকে কেবল দামের প্রতিযোগিতা থেকে বের করে প্রিমিয়াম মার্কেট লিডারশিপে নিয়ে যায়।"
        ),
        "callout": "",
    },
    {
        "order": 11,
        "slug": "bn-pnl-impact",
        "title": "৪. হাসপাতালের সমন্বিত লাভ-ক্ষতি (P&L) প্রভাবের সারসংক্ষেপ",
        "body": (
            "| বিভাগ | সমাধানকৃত ক্ষতি | P&L প্রভাব |\n"
            "|---|---|---|\n"
            "| ডায়াগনস্টিকস ও ইমেজিং | বাইরের ল্যাবে রোগী হারানো রোধ করে | ইন-হাউস টেস্ট সম্পন্ন হওয়ার হার বৃদ্ধি |\n"
            "| হাসপাতাল ফার্মেসি | আংশিক ওষুধ কেনা ও বাইরের দোকানে চলে যাওয়া রোধ করে | পূর্ণ প্রেসক্রিপশন বিক্রি ও রিফিল আয় বৃদ্ধি |\n"
            "| OPD কনসালটেশন | ভিজিট-পরবর্তী বিভ্রান্তি ও রোগী হারানো কমায় | ফলো-আপ ও পুনরাবৃত্ত ভিজিট বৃদ্ধি |\n"
            "| IPD ও ক্রনিক কেয়ার | বড় প্রসিডিউরে সিদ্ধান্তহীনতা দূর করে | উচ্চ-মার্জিন চিকিৎসা কনভার্সন বৃদ্ধি |\n"
            "| অপারেশন ও স্টাফিং | পুনরাবৃত্ত সাধারণ প্রশ্নের চাপ কমায় | বিলযোগ্য সেবার সক্ষমতা বৃদ্ধি ও পরিচালন ব্যয় নিয়ন্ত্রণ |\n"
            "| কর্পোরেট ও ব্র্যান্ড | কেবল দামের প্রতিযোগিতা থেকে মুক্তি দেয় | প্রাইসিং পাওয়ার ও B2B কর্পোরেট চুক্তি অর্জন |"
        ),
        "callout": "",
    },
    {
        "order": 12,
        "slug": "bn-commercial-model",
        "title": "৫. বাণিজ্যিক কাঠামো ও আয়ের মডেল (Monetization Model)",
        "body": (
            "MediGuard AI একটি স্কেলেবল B2B হেলথকেয়ার অবকাঠামো ব্যবসা হিসেবে পরিকল্পিত, যা স্বল্পমেয়াদি ব্যক্তিগত অ্যাপ "
            "সাবস্ক্রিপশনের বদলে স্থিতিশীল ও পুনরাবৃত্ত এন্টারপ্রাইজ আয় তৈরি করে।\n\n"
            "১. **বুথ হার্ডওয়্যার ডিপ্লয়মেন্ট (ক্রয় বা লিজ):** হাসপাতালগুলো কমপ্যাক্ট, স্বল্প-রক্ষণাবেক্ষণযোগ্য MediGuard AI কিয়স্ক সরাসরি ক্রয় বা লিজ নিতে পারবে।\n"
            "২. **রিকারিং এন্টারপ্রাইজ SaaS সাবস্ক্রিপশন:** প্রতিটি বুথ বা শাখার জন্য মাসিক/বার্ষিক লাইসেন্স ফি, যার মধ্যে AI ডকুমেন্ট প্রসেসিং, মেডিকেল ডেটা আপডেট, আপটাইম SLA এবং অ্যানালিটিক্স ড্যাশবোর্ড অন্তর্ভুক্ত।\n"
            "৩. **HMS, ল্যাব ও ফার্মেসি ইন্টিগ্রেশন ফি:** হাসপাতালের বিদ্যমান হসপিটাল ম্যানেজমেন্ট সিস্টেম (HMS), ডায়াগনস্টিক বুকিং এবং ফার্মেসি ইনভেন্টরির সাথে কাস্টম ইন্টিগ্রেশন।\n"
            "৪. **মাল্টি-ব্রাঞ্চ নেটওয়ার্ক সম্প্রসারণ:** একটি ফ্ল্যাগশিপ শাখায় ROI প্রমাণিত হলে একই প্রযুক্তি দ্রুত গ্রুপের অন্যান্য হাসপাতাল, ডায়াগনস্টিক চেইন ও ক্লিনিকে সম্প্রসারিত করা যাবে।"
        ),
        "callout": "",
    },
    {
        "order": 13,
        "slug": "bn-competitive-moat",
        "title": "৬. প্রতিযোগিতামূলক সুবিধা ও এন্টারপ্রাইজ স্কেলেবিলিটি",
        "body": (
            "সাধারণ সিম্পটম-চেকার অ্যাপ বা চ্যাটবট দিয়ে হাসপাতালের ভেতরে MediGuard AI-এর মতো প্রভাব তৈরি করা সম্ভব নয়:\n\n"
            "- **পয়েন্ট-অব-কেয়ার ফিজিক্যাল উপস্থিতি:** ল্যাব টেস্ট, ওষুধ কেনা ও ফলো-আপের সিদ্ধান্ত নেওয়ার ঠিক সেই গুরুত্বপূর্ণ ৫ মিনিটের মধ্যেই রোগীর সাথে যুক্ত হয়।\n"
            "- **এন্ড-টু-এন্ড ডকুমেন্ট ইন্টেলিজেন্স স্ট্যাক:** প্রেসক্রিপশন OCR, ল্যাব/ইমেজিং রিপোর্ট বিশ্লেষণ, ড্রাগ ইন্টারঅ্যাকশন সতর্কতা, সহজ বাংলা/ইংরেজি ব্যাখ্যা এবং প্রাতিষ্ঠানিক রাউটিং এক প্ল্যাটফর্মে সমন্বিত।\n"
            "- **গভীর প্রাতিষ্ঠানিক সংযুক্তি (Institutional Lock-In):** হাসপাতালের ফার্মেসি ইনভেন্টরি, ডায়াগনস্টিক ক্যাটালগ এবং HMS-এর সাথে যুক্ত হলে এটি হাসপাতালের অপরিহার্য বাণিজ্যিক অবকাঠামোয় পরিণত হয়।\n"
            "- **বহুমুখী বাজার সম্প্রসারণের সুযোগ:** মূল প্রযুক্তিটি বড় বেসরকারি হাসপাতাল ছাড়াও ডায়াগনস্টিক চেইন, স্পেশালিটি ক্লিনিক এবং রিটেইল ফার্মেসি নেটওয়ার্কে সম্প্রসারণযোগ্য, যা আঞ্চলিক ও আন্তর্জাতিক পর্যায়ে বড় হেলথকেয়ার ইনফ্রাস্ট্রাকচার ব্যবসা গড়ে তোলার ভিত্তি তৈরি করে।"
        ),
        "callout": (
            "বিশেষ দ্রষ্টব্য: দীর্ঘমেয়াদি বড় পরিসরের প্রবৃদ্ধি আমাদের কৌশলগত লক্ষ্য ও বাজার সম্ভাবনা নির্দেশ করে, "
            "যা পাইলট ডেটার মাধ্যমে ধাপে ধাপে যাচাই করা হবে।"
        ),
    },
    {
        "order": 14,
        "slug": "bn-pilot-roadmap",
        "title": "৭. ঝুঁকিমুক্ত পাইলট রোডম্যাপ ও বিনিয়োগ প্রস্তাবনা",
        "body": (
            "আমরা কোনো হাসপাতাল বোর্ড বা বিনিয়োগকারীকে কেবল অনুমানের ওপর বিনিয়োগ করতে বলছি না। আমরা একটি সুশৃঙ্খল, "
            "KPI-ভিত্তিক রোলআউট প্রস্তাব করছি যেখানে স্কেল করার আগে একটি লাইভ হাসপাতালে সরাসরি ROI প্রমাণিত হবে।\n\n"
            "- **ধাপ ১ (ফ্ল্যাগশিপ পাইলট):** ব্যস্ত OPD বা ফার্মেসি লবিতে ১-২টি MediGuard AI বুথ স্থাপন। মূল KPI: দৈনিক স্ক্যান সংখ্যা, রোগীর সন্তুষ্টি স্কোর, গড় ব্যবহারের সময়।\n"
            "- **ধাপ ২ (রাজস্ব যাচাইকরণ):** ৬০-৯০ দিন ধরে সমন্বিত বিভাগগুলোর প্রবৃদ্ধি পরিমাপ। মূল KPI: ইন-হাউস ল্যাব টেস্ট বৃদ্ধির হার (%), ফার্মেসি বিক্রি বৃদ্ধির হার (%), ৯০ দিনের OPD ফলো-আপ রিটার্ন রেট।\n"
            "- **ধাপ ৩ (এন্টারপ্রাইজ স্কেল):** সম্পূর্ণ HMS/ফার্মেসি/ল্যাব ইন্টিগ্রেশন এবং একাধিক শাখায় সম্প্রসারণ। মূল KPI: প্রতি বুথে নিট অতিরিক্ত আয়, পে-ব্যাক পিরিয়ড এবং গ্রুপ-ব্যাপী EBITDA বৃদ্ধি।\n\n"
            "বেসরকারি স্বাস্থ্যসেবা এমন এক যুগে প্রবেশ করছে যেখানে রোগীর প্রতি তথ্যের স্বচ্ছতা কেবল নৈতিকতা নয়, বরং ব্যালেন্স "
            "শিটে সবচেয়ে শক্তিশালী প্রতিযোগিতামূলক হাতিয়ার। MediGuard AI আপনার হাসপাতালের প্রতিটি প্রেসক্রিপশন ও ল্যাব রিপোর্টকে "
            "উচ্চতর ডায়াগনস্টিক ব্যবহার, শক্তিশালী ফার্মেসি আয়, গভীর রোগী আনুগত্য এবং দক্ষ পরিচালন ব্যবস্থার ইঞ্জিনে পরিণত করে। "
            "আমাদের লাইভ ডেমো প্রমাণ করে প্রযুক্তিটি আজই কার্যকর; এখন পরবর্তী ধাপ হলো একটি একক-হাসপাতাল পাইলটের মাধ্যমে আপনার "
            "P&L-এ পরিমাপযোগ্য আয় বৃদ্ধি যুক্ত করা।"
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

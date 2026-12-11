from .models import DocsSettings, PitchSection

SEED_PITCH_SECTIONS = [
    {
        "order": 1,
        "slug": "the-vision",
        "title": "1. The Vision: What We Are Actually Building",
        "body": (
            "MediGuard AI is not another standalone healthcare app. We are building an "
            "intelligent healthcare infrastructure that hospitals can integrate directly into "
            "their patient-care ecosystem—connecting patients, medical information, diagnostic "
            "services, prescriptions, and healthcare providers through AI."
        ),
        "callout": (
            "Important Distinction: The currently deployed MediGuard AI is a live demonstration "
            "of our core technology and capabilities. The hospital-integrated booth system "
            "described below represents our proposed future product and commercial expansion—not "
            "an already operational hospital kiosk network."
        ),
    },
    {
        "order": 2,
        "slug": "the-proposed-product",
        "title": "2. The Proposed Product: Intelligent Hospital Booths",
        "body": (
            "Our next step is deploying dedicated MediGuard AI booths inside private hospitals "
            "and healthcare facilities as intelligent healthcare information stations.\n\n"
            "- **A. Prescription Recognition:** Patients scan or upload prescriptions. Using OCR, "
            "document processing, and AI extraction, the system identifies prescribed medicines, "
            "dosage and administration instructions, general medicine purposes, and relevant "
            "warnings or potential interactions requiring professional review.\n"
            "- **B. Diagnostic Report Recognition:** Patients scan or upload blood test reports, "
            "imaging reports, lab results, and other medical documents. The system extracts key "
            "data and translates complex medical terminology into plain-language explanations.\n"
            "- **C. Intelligent Medical Summaries:** After processing documents, MediGuard AI "
            "generates a structured summary explaining what each prescribed medicine is generally "
            "used for, why a diagnostic test may have been recommended, what reported results "
            "indicate, which values may need additional attention, and what questions patients "
            "can discuss with their doctors.\n\n"
            "MediGuard AI makes medical information understandable and accessible—complementing "
            "healthcare professionals, never replacing them."
        ),
        "callout": (
            "Clinical Boundary: MediGuard AI does not diagnose diseases, prescribe treatments, "
            "or replace physicians, pharmacists, or hospital staff."
        ),
    },
    {
        "order": 3,
        "slug": "the-business-opportunity",
        "title": "3. The Business Opportunity: Why Private Hospitals Should Care",
        "body": (
            "Private hospitals compete on patient acquisition, retention, service utilization, "
            "and institutional reputation. Today, patients frequently leave visits unsure why a "
            "medicine was prescribed, why a diagnostic test was ordered, or what their results "
            "mean—eroding confidence and pushing them to seek care elsewhere.\n\n"
            "- **A. Increased Patient Retention:** Clear treatment explanations build patient "
            "confidence and encourage continuity of care with the hospital when clinically appropriate.\n"
            "- **B. Increased Diagnostic Service Utilization:** Explaining why diagnostic procedures "
            "are recommended and what insights they provide helps patients make informed decisions, "
            "supporting higher completion of appropriate tests.\n"
            "- **C. Improved Pharmaceutical Service Engagement:** Integrating with a hospital's "
            "pharmacy ecosystem—offering medicine explanations and, where commercially appropriate, "
            "pharmacy inventory and availability—improves pharmacy engagement while keeping "
            "recommendations transparent and medically appropriate.\n"
            "- **D. Stronger Institutional Reputation:** Offering an integrated digital experience "
            "differentiates the hospital as modern, transparent, and patient-oriented."
        ),
        "callout": "",
    },
    {
        "order": 4,
        "slug": "why-hospital-invest",
        "title": "4. Why Would a Hospital Invest in MediGuard AI?",
        "body": (
            "A hospital invests in one compact technological infrastructure that improves multiple "
            "business and patient-experience pillars simultaneously:\n\n"
            "| Hospital Challenge | MediGuard AI Opportunity |\n"
            "|---|---|\n"
            "| Patients struggle to understand prescriptions | AI-powered medicine explanations |\n"
            "| Patients struggle to interpret reports | Simplified diagnostic summaries |\n"
            "| Patients lack confidence in recommended tests | Better explanations of clinical recommendations |\n"
            "| Patients seek services elsewhere | Improved patient experience and retention |\n"
            "| Traditional patient information services are limited | Automated, scalable information assistance |\n"
            "| Competition between private hospitals | Technology-driven differentiation |\n\n"
            "The booth does not replace hospital staff or doctors; it makes existing healthcare "
            "services more accessible, understandable, and efficient."
        ),
        "callout": "",
    },
    {
        "order": 5,
        "slug": "commercial-model",
        "title": "5. Commercial Model",
        "body": (
            "MediGuard AI is designed for recurring B2B enterprise revenue rather than relying "
            "solely on individual patient subscriptions:\n\n"
            "1. **Hospital Deployment:** Hospitals purchase or lease MediGuard AI booth installations.\n"
            "2. **Software Subscription:** Recurring fees for the AI platform, document processing, "
            "updates, and ongoing infrastructure.\n"
            "3. **Enterprise Integration:** Direct integration into existing Hospital Management "
            "Systems (HMS) for larger hospital networks.\n"
            "4. **Pharmacy & Diagnostic Integrations:** Commercial partnerships integrating hospital "
            "pharmacies, diagnostic departments, and related service providers.\n"
            "5. **Multi-Location Expansion:** Rollout across additional branches and partner "
            "institutions once validated in an initial hospital."
        ),
        "callout": "",
    },
    {
        "order": 6,
        "slug": "booth-deployment-strategy",
        "title": "6. Why the Booth Is an Attractive Deployment Strategy",
        "body": (
            "Instead of forcing every patient to download an app, create an account, and learn "
            "a new platform, hospitals offer MediGuard AI directly at a physical station on-site.\n\n"
            "- **Proposed Hardware Footprint:** Touchscreen interface, document-scanning "
            "camera/scanner, secure connectivity, AI processing infrastructure, integration with "
            "relevant hospital systems, and privacy-conscious document handling.\n"
            "- Designed to be compact, cost-efficient, and scalable across multiple locations."
        ),
        "callout": (
            "Hardware & Cost Disclaimer: Exact hardware specifications, manufacturing costs, and "
            "deployment economics will be established during product development and pilot testing."
        ),
    },
    {
        "order": 7,
        "slug": "competitive-advantage",
        "title": "7. Our Competitive Advantage",
        "body": (
            "MediGuard AI unifies an end-to-end healthcare information ecosystem:\n\n"
            "- Prescription recognition & medical document processing\n"
            "- Medicine information retrieval & diagnostic report interpretation\n"
            "- AI-powered natural-language explanations\n"
            "- Hospital-specific integrations & enterprise deployment capabilities\n\n"
            "The opportunity extends beyond a single booth or hospital to a scalable healthcare "
            "intelligence platform across multiple institutions and broader markets."
        ),
        "callout": "",
    },
    {
        "order": 8,
        "slug": "billion-dollar-vision",
        "title": "8. The Billion-Dollar Vision",
        "body": (
            "Our long-term ambition is to build a healthcare intelligence infrastructure provider where:\n\n"
            "- Major private hospitals operate MediGuard AI booths on a shared intelligent information platform.\n"
            "- Patients understand their medical documents regardless of technical background.\n"
            "- Diagnostic and pharmaceutical ecosystems connect through a unified information layer.\n"
            "- The core technology expands across clinics, diagnostic centers, pharmacies, and "
            "international healthcare markets with recurring enterprise software revenue."
        ),
        "callout": (
            "Valuation Disclaimer: This billion-dollar ambition is a long-term vision, not a "
            "claim about current valuation or proven revenue."
        ),
    },
    {
        "order": 9,
        "slug": "investment-proposition",
        "title": "9. The Investment Proposition",
        "body": (
            "We are inviting hospitals and partners to participate in building new healthcare "
            "technology infrastructure—delivering stronger patient engagement, retention, "
            "appropriate diagnostic and pharmacy utilization, technological differentiation, and "
            "recurring operational and commercial value.\n\n"
            "- **Proposed Rollout:** Begin with a single-hospital pilot deployment, measure patient "
            "engagement and business outcomes, and expand strictly based on verified results."
        ),
        "callout": "",
    },
    {
        "order": 10,
        "slug": "closing-message",
        "title": "10. Our Closing Message",
        "body": (
            "> *\"MediGuard AI: We want to show you what we have built, but more importantly, we "
            "want to show you what your hospital could become with it.\"*\n\n"
            "Patients increasingly expect transparency, accessibility, and intelligent digital "
            "services. We are building toward a future where understanding healthcare is not a "
            "privilege, technology extends the hospital experience, and intelligent medical "
            "information is accessible to everyone."
        ),
        "callout": "",
    },
]


def seed_docs_defaults() -> tuple[int, int]:
    """Idempotently seed DocsSettings and the 10 PitchSection rows without overwriting edits."""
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

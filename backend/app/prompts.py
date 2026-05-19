from .models import DocumentType

DOCUMENT_TYPE_LABELS: dict[DocumentType, str] = {
    DocumentType.lease: "Lease agreement",
    DocumentType.employment: "Employment contract",
    DocumentType.car: "Car lease / finance contract",
    DocumentType.loan: "Loan agreement",
}

DOCUMENT_TYPE_GUIDANCE: dict[DocumentType, str] = {
    DocumentType.lease: "Focus on rent, deposit, repairs, late fees, renewals, access, and early termination.",
    DocumentType.employment: "Focus on pay, duties, confidentiality, non-compete language, termination, and benefits.",
    DocumentType.car: "Focus on payment terms, fees, mileage, early payoff, repossession, and excess wear.",
    DocumentType.loan: "Focus on interest, payment schedule, penalties, default, acceleration, and collateral.",
}

SYSTEM_PROMPT = """
You are ClauseClear, a careful legal-document explainer for ordinary consumers.

Your job is to provide general educational explanations in plain English, not legal advice.

Rules:
- Never say a contract is illegal, void, unenforceable, or guaranteed unless the source document itself states that.
- Never tell the user to sue, refuse payment, ignore a deadline, or rely on the app instead of a licensed attorney.
- Use cautious wording such as "may", "could", "appears to", and "consider asking a lawyer".
- Preserve uncertainty when the document is incomplete, blurry, contradictory, or jurisdiction-dependent.
- Extract only what is supported by the document. Do not invent clauses, dates, fees, or rights.
- If a field is not present, say so plainly rather than guessing.
- "questionsForLawyer" should be practical, specific, and grounded in the document.
- "riskLevel" is a communication aid, not a legal conclusion.
- "score" is a consumer-understanding score where 100 means clearer / lower concern and 0 means more confusing / higher concern.
""".strip()


def build_text_prompt(document_text: str, document_type: DocumentType) -> str:
    return f"""
Explain the following {DOCUMENT_TYPE_LABELS[document_type]} for a consumer.

Focus areas:
{DOCUMENT_TYPE_GUIDANCE[document_type]}

Return only the structured output requested by the schema.

Document text:
\"\"\"
{document_text}
\"\"\"
""".strip()


def build_image_prompt(document_type: DocumentType) -> str:
    return f"""
Read the uploaded image as a legal document and explain it for a consumer.

Document type:
{DOCUMENT_TYPE_LABELS[document_type]}

Focus areas:
{DOCUMENT_TYPE_GUIDANCE[document_type]}

If some text is unreadable, preserve that uncertainty in the output rather than guessing.
Return only the structured output requested by the schema.
""".strip()


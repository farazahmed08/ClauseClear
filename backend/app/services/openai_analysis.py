import base64
from pathlib import Path

import httpx

from ..config import Settings
from ..models import ModelAnalysis
from ..prompts import SYSTEM_PROMPT, build_image_prompt, build_text_prompt
from ..models import DocumentType


ANALYSIS_SCHEMA = {
    "type": "object",
    "additionalProperties": False,
    "properties": {
        "documentTitle": {"type": "string"},
        "summary": {"type": "string"},
        "whatThisMeansForYou": {"type": "string"},
        "score": {"type": "integer", "minimum": 0, "maximum": 100},
        "riskLevel": {"type": "string", "enum": ["Low", "Medium", "High"]},
        "obligations": {"type": "array", "items": {"type": "string"}},
        "dates": {
            "type": "array",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "properties": {
                    "label": {"type": "string"},
                    "value": {"type": "string"},
                },
                "required": ["label", "value"],
            },
        },
        "fees": {"type": "array", "items": {"type": "string"}},
        "riskyClauses": {
            "type": "array",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "properties": {
                    "title": {"type": "string"},
                    "originalClause": {"type": "string"},
                    "plainEnglish": {"type": "string"},
                    "whyItMatters": {"type": "string"},
                    "askBeforeSigning": {"type": "string"},
                },
                "required": [
                    "title",
                    "originalClause",
                    "plainEnglish",
                    "whyItMatters",
                    "askBeforeSigning",
                ],
            },
        },
        "questionsForLawyer": {"type": "array", "items": {"type": "string"}},
        "terms": {
            "type": "array",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "properties": {
                    "term": {"type": "string"},
                    "definition": {"type": "string"},
                },
                "required": ["term", "definition"],
            },
        },
    },
    "required": [
        "documentTitle",
        "summary",
        "whatThisMeansForYou",
        "score",
        "riskLevel",
        "obligations",
        "dates",
        "fees",
        "riskyClauses",
        "questionsForLawyer",
        "terms",
    ],
}


async def analyze_text_document(
    *,
    text: str,
    document_type: DocumentType,
    settings: Settings,
) -> ModelAnalysis:
    payload = _base_payload(settings)
    payload["input"] = [
        {"role": "system", "content": [{"type": "input_text", "text": SYSTEM_PROMPT}]},
        {
            "role": "user",
            "content": [{"type": "input_text", "text": build_text_prompt(text, document_type)}],
        },
    ]
    return await _request_analysis(payload, settings)


async def analyze_image_document(
    *,
    file_name: str,
    file_bytes: bytes,
    document_type: DocumentType,
    settings: Settings,
) -> ModelAnalysis:
    mime_type = _image_mime_type(file_name)
    encoded = base64.b64encode(file_bytes).decode("ascii")
    payload = _base_payload(settings)
    payload["input"] = [
        {"role": "system", "content": [{"type": "input_text", "text": SYSTEM_PROMPT}]},
        {
            "role": "user",
            "content": [
                {"type": "input_text", "text": build_image_prompt(document_type)},
                {
                    "type": "input_image",
                    "image_url": f"data:{mime_type};base64,{encoded}",
                },
            ],
        },
    ]
    return await _request_analysis(payload, settings)


def _base_payload(settings: Settings) -> dict:
    return {
        "model": settings.openai_model,
        "text": {
            "format": {
                "type": "json_schema",
                "name": "legal_document_analysis",
                "schema": ANALYSIS_SCHEMA,
                "strict": True,
            }
        },
    }


async def _request_analysis(payload: dict, settings: Settings) -> ModelAnalysis:
    headers = {
        "Authorization": f"Bearer {settings.openai_api_key}",
        "Content-Type": "application/json",
    }

    async with httpx.AsyncClient(timeout=settings.request_timeout_seconds) as client:
        response = await client.post(
            "https://api.openai.com/v1/responses",
            headers=headers,
            json=payload,
        )

    if response.status_code >= 400:
        raise RuntimeError(f"OpenAI request failed with status {response.status_code}.")

    payload = response.json()
    output_text = _extract_output_text(payload)
    return ModelAnalysis.model_validate_json(output_text)


def _extract_output_text(payload: dict) -> str:
    chunks: list[str] = []

    for item in payload.get("output", []):
        if item.get("type") != "message":
            continue

        for content in item.get("content", []):
            if content.get("type") == "output_text" and isinstance(content.get("text"), str):
                chunks.append(content["text"])

    if not chunks:
        raise RuntimeError("Model response did not contain text output.")

    return "".join(chunks)


def _image_mime_type(file_name: str) -> str:
    extension = Path(file_name).suffix.lower()
    mapping = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
    }

    if extension not in mapping:
        raise ValueError("Unsupported image type.")

    return mapping[extension]

from datetime import datetime, timezone
from enum import Enum
from typing import Literal

from pydantic import BaseModel, Field


class DocumentType(str, Enum):
    lease = "lease"
    employment = "employment"
    car = "car"
    loan = "loan"


class RiskLevel(str, Enum):
    low = "Low"
    medium = "Medium"
    high = "High"


class DateItem(BaseModel):
    label: str
    value: str


class RiskyClause(BaseModel):
    title: str
    originalClause: str
    plainEnglish: str
    whyItMatters: str
    askBeforeSigning: str


class LegalTerm(BaseModel):
    term: str
    definition: str


class ModelAnalysis(BaseModel):
    documentTitle: str
    summary: str
    whatThisMeansForYou: str
    score: int = Field(ge=0, le=100)
    riskLevel: RiskLevel
    obligations: list[str]
    dates: list[DateItem]
    fees: list[str]
    riskyClauses: list[RiskyClause]
    questionsForLawyer: list[str]
    terms: list[LegalTerm]


class AnalysisResult(ModelAnalysis):
    documentTypeLabel: str
    sourceFileName: str
    analyzedAt: str

    @classmethod
    def from_model_output(
        cls,
        model_output: ModelAnalysis,
        *,
        document_type_label: str,
        source_file_name: str,
    ) -> "AnalysisResult":
        return cls(
            **model_output.model_dump(),
            documentTypeLabel=document_type_label,
            sourceFileName=source_file_name,
            analyzedAt=datetime.now(timezone.utc).isoformat(),
        )


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"
    service: str = "clauseclear-api"


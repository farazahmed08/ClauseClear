from pathlib import Path

from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from .config import Settings, get_settings
from .models import AnalysisResult, DocumentType, HealthResponse
from .prompts import DOCUMENT_TYPE_LABELS
from .services.extractors import (
    SUPPORTED_DOCUMENT_EXTENSIONS,
    SUPPORTED_IMAGE_EXTENSIONS,
    extract_text,
)
from .services.openai_analysis import analyze_image_document, analyze_text_document


app = FastAPI(
    title="ClauseClear API",
    version="1.0.0",
    description="Privacy-first legal document explanation API.",
)

settings = get_settings()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origin_list,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


@app.get("/v1/health", response_model=HealthResponse)
async def health() -> HealthResponse:
    return HealthResponse()


@app.post("/v1/analyze", response_model=AnalysisResult)
async def analyze_document(
    documentType: DocumentType = Form(...),
    file: UploadFile = File(...),
    current_settings: Settings = Depends(get_settings),
) -> AnalysisResult:
    file_name = file.filename or "uploaded-document"
    extension = Path(file_name).suffix.lower()

    if extension not in SUPPORTED_DOCUMENT_EXTENSIONS | SUPPORTED_IMAGE_EXTENSIONS:
        raise HTTPException(
            status_code=415,
            detail="Unsupported file type. Upload PDF, DOCX, TXT, PNG, JPG, JPEG, or WEBP.",
        )

    file_bytes = await file.read()

    if not file_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(file_bytes) > current_settings.max_upload_bytes:
        raise HTTPException(status_code=413, detail="File exceeds the 20 MB upload limit.")

    try:
        extracted_text = extract_text(file_name, file_bytes)
        if extracted_text is None:
            model_output = await analyze_image_document(
                file_name=file_name,
                file_bytes=file_bytes,
                document_type=documentType,
                settings=current_settings,
            )
        else:
            if len(extracted_text.strip()) < 60:
                raise HTTPException(
                    status_code=422,
                    detail="This document does not contain enough readable text. Try a clearer scan or image.",
                )
            if len(extracted_text) > current_settings.max_text_chars:
                raise HTTPException(
                    status_code=413,
                    detail="This document is too long for the current plan. Try a shorter document or split it into parts.",
                )
            model_output = await analyze_text_document(
                text=extracted_text,
                document_type=documentType,
                settings=current_settings,
            )
    except HTTPException:
        raise
    except ValueError as error:
        raise HTTPException(status_code=415, detail=str(error)) from error
    except RuntimeError as error:
        raise HTTPException(status_code=502, detail=str(error)) from error
    finally:
        # Raw upload bytes only live in memory during this request and are intentionally not persisted.
        file_bytes = b""
        await file.close()

    return AnalysisResult.from_model_output(
        model_output,
        document_type_label=DOCUMENT_TYPE_LABELS[documentType],
        source_file_name=file_name,
    )

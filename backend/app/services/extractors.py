from io import BytesIO
from pathlib import Path

from docx import Document
from pypdf import PdfReader


SUPPORTED_DOCUMENT_EXTENSIONS = {".pdf", ".docx", ".txt"}
SUPPORTED_IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}


def extract_text(file_name: str, file_bytes: bytes) -> str | None:
    extension = Path(file_name).suffix.lower()

    if extension == ".pdf":
        return _extract_pdf_text(file_bytes)
    if extension == ".docx":
        return _extract_docx_text(file_bytes)
    if extension == ".txt":
        return file_bytes.decode("utf-8", errors="ignore").strip()
    if extension in SUPPORTED_IMAGE_EXTENSIONS:
        return None

    raise ValueError("Unsupported file type.")


def _extract_pdf_text(file_bytes: bytes) -> str:
    reader = PdfReader(BytesIO(file_bytes))
    pages = [(page.extract_text() or "").strip() for page in reader.pages]
    return "\n\n".join(page for page in pages if page).strip()


def _extract_docx_text(file_bytes: bytes) -> str:
    document = Document(BytesIO(file_bytes))
    return "\n".join(paragraph.text for paragraph in document.paragraphs if paragraph.text).strip()


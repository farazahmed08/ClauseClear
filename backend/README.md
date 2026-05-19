# ClauseClear API

FastAPI backend for privacy-first legal document analysis.

## What it does

- Accepts PDF, DOCX, TXT, PNG, JPG, JPEG, and WEBP uploads
- Extracts text from text-based documents
- Uses multimodal analysis for image uploads
- Returns a structured response matching the mobile app's `AnalysisResult`
- Keeps uploaded file bytes in memory only for the duration of the request
- Rejects oversized uploads and unusually long text payloads before analysis

## Local setup

1. Create a virtual environment and install dependencies:

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. Copy env vars:

   ```bash
   cp .env.example .env
   ```

3. Add your OpenAI API key to `.env`.

4. Start the API:

   ```bash
   uvicorn app.main:app --reload
   ```

5. Health check:

   ```bash
   curl http://localhost:8000/v1/health
   ```

## Production notes

- Put this API behind HTTPS.
- Set `ALLOWED_ORIGINS` to your real app origins.
- Add gateway-level rate limiting before public launch.
- Add observability that records request metadata, not raw documents.
- Keep legal review and privacy-policy review in the release checklist.

# ClauseClear

ClauseClear is a privacy-first mobile app for explaining legal documents in plain English before someone signs them.

## What this launchable v1 includes

- PDF / DOCX / TXT upload
- Photo upload for scanned documents
- Camera scan flow for paper documents
- Four supported document types:
  - Lease agreement
  - Employment contract
  - Car lease / finance contract
  - Loan agreement
- Plain-English summary
- Key obligations
- Important dates and deadlines
- Fees, penalties, and payment terms
- Risky clauses
- Questions to ask a lawyer
- "What this means for you" section
- Definitions of legal terms
- Document score / risk level
- Exportable PDF summary
- Safety-first educational disclaimer language
- Live backend integration path
- 20 MB upload guardrails
- Privacy copy centered on non-retention of raw uploads

## Architecture

```text
Mobile app (Expo / React Native)
        |
        | multipart upload
        v
ClauseClear API (FastAPI)
        |
        | text extraction or image analysis
        v
OpenAI Responses API with structured JSON output
        |
        v
Plain-English summary returned to device
```

The backend is in `backend/`. Raw upload bytes are intended to exist only for the active request and are not persisted by default.

## Run locally: mobile app

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo app:

   ```bash
   npm run start
   ```

3. Open it in Expo Go or a simulator.

4. Copy `.env.example` to `.env` and set:

   ```bash
   EXPO_PUBLIC_API_BASE_URL=http://localhost:8000
   EXPO_PUBLIC_USE_MOCK_ANALYSIS=false
   ```

## Run locally: backend

See `backend/README.md`.

## API contract

The app calls:

```http
POST /v1/analyze
Content-Type: multipart/form-data

file=<uploaded file>
documentType=lease
```

The response should match `AnalysisResult` in `src/types.ts`.

## Product stance

ClauseClear provides general educational explanations only. It should not claim that a document is illegal, guarantee rights, or replace a licensed attorney.

## Before public launch

- Add your production API URL and OpenAI key
- Deploy the backend behind HTTPS
- Run device QA on iPhone and Android
- Add app-store privacy disclosures and legal review
- Add billing only after the core analysis flow is stable

See `docs/LAUNCH_CHECKLIST.md` for the full release checklist and `docs/ARCHITECTURE.md` for the system shape.

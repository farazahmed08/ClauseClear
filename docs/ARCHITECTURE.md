# Architecture

```text
Expo mobile app
  ├─ Uploads PDF / DOCX / TXT / image
  ├─ Collects explicit educational-use acknowledgement
  ├─ Calls ClauseClear API
  └─ Renders summary + exports PDF locally

ClauseClear API
  ├─ Validates size and file type
  ├─ Extracts text from PDF / DOCX / TXT
  ├─ Sends image uploads through multimodal analysis
  ├─ Requests schema-locked JSON from the model
  └─ Returns normalized analysis without persisting raw upload bytes
```

## Why this shape

- The mobile client never contains the model key.
- Sensitive source documents are not retained by default.
- The AI response is constrained to a schema so the app can render it reliably.
- The first release stays focused on one job: help a person understand what they are about to sign.


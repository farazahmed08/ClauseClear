# ClauseClear Launch Checklist

## Required before public release

- Configure production environment variables for the mobile app and backend
- Deploy the backend behind HTTPS
- Store the OpenAI API key only on the backend, never in the mobile app
- Run iPhone and Android device QA with:
  - PDF upload
  - DOCX upload
  - Camera scan
  - Image upload
  - Timeout / retry behavior
  - PDF export
- Have a qualified lawyer review:
  - disclaimer language
  - privacy policy
  - terms of use
  - risky-clause phrasing
- Publish app-store privacy disclosures
- Add rate limiting and abuse monitoring at the gateway / hosting layer
- Add deletion and retention commitments to the public privacy policy

## Recommended before scale

- Add analytics that track funnel events without logging document contents
- Add crash reporting
- Add automated tests for extractors and API responses
- Add user accounts only when saved history or billing truly needs them
- Add payment flows only after the core analysis experience is stable


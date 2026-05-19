import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import type { AnalysisResult } from '../types';

export async function exportSummaryPdf(analysis: AnalysisResult) {
  const html = buildSummaryHtml(analysis);
  const { uri } = await Print.printToFileAsync({ html });
  const sharingAvailable = await Sharing.isAvailableAsync();

  if (!sharingAvailable) {
    throw new Error('Sharing is not available on this device.');
  }

  await Sharing.shareAsync(uri, {
    mimeType: 'application/pdf',
    dialogTitle: 'Share ClauseClear summary',
    UTI: '.pdf',
  });
}

function buildSummaryHtml(analysis: AnalysisResult) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            color: #18211D;
            padding: 24px;
            line-height: 1.45;
          }
          h1, h2, h3 {
            margin-bottom: 8px;
          }
          .eyebrow {
            color: #7A6340;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            font-size: 12px;
          }
          .card {
            border: 1px solid #E5DDD2;
            border-radius: 14px;
            padding: 16px;
            margin-top: 14px;
          }
          .muted {
            color: #58635F;
          }
          .badge {
            display: inline-block;
            border-radius: 999px;
            padding: 6px 10px;
            background: #F7F3EE;
            margin-top: 6px;
          }
          ul {
            padding-left: 18px;
          }
          .clause {
            border-top: 1px solid #E5DDD2;
            padding-top: 12px;
            margin-top: 12px;
          }
        </style>
      </head>
      <body>
        <p class="eyebrow">ClauseClear summary</p>
        <h1>${escapeHtml(analysis.documentTitle)}</h1>
        <p class="muted">${escapeHtml(analysis.documentTypeLabel)} · Source file: ${escapeHtml(
          analysis.sourceFileName,
        )}</p>
        <div class="badge">Risk level: ${escapeHtml(analysis.riskLevel)} · Score: ${
          analysis.score
        }/100</div>

        ${section('Plain-English summary', `<p>${escapeHtml(analysis.summary)}</p>`)}
        ${section('What this means for you', `<p>${escapeHtml(analysis.whatThisMeansForYou)}</p>`)}
        ${section('Key obligations', list(analysis.obligations))}
        ${section(
          'Important dates and deadlines',
          list(analysis.dates.map((item) => `${item.label}: ${item.value}`)),
        )}
        ${section('Fees, penalties, and payment terms', list(analysis.fees))}
        ${section(
          'Risky clauses',
          analysis.riskyClauses
            .map(
              (clause) => `
                <div class="clause">
                  <h3>${escapeHtml(clause.title)}</h3>
                  <p><strong>Original clause:</strong> ${escapeHtml(clause.originalClause)}</p>
                  <p><strong>Plain English:</strong> ${escapeHtml(clause.plainEnglish)}</p>
                  <p><strong>Why it matters:</strong> ${escapeHtml(clause.whyItMatters)}</p>
                  <p><strong>Ask before signing:</strong> ${escapeHtml(clause.askBeforeSigning)}</p>
                </div>
              `,
            )
            .join(''),
        )}
        ${section('Questions to ask a lawyer', list(analysis.questionsForLawyer))}
        ${section(
          'Definitions of legal terms',
          analysis.terms
            .map(
              (term) =>
                `<p><strong>${escapeHtml(term.term)}:</strong> ${escapeHtml(term.definition)}</p>`,
            )
            .join(''),
        )}
        ${section(
          'Safety note',
          '<p>This app provides general educational explanations of legal documents in plain language. It does not provide legal advice, does not create an attorney-client relationship, and should not be used as a substitute for a licensed attorney.</p>',
        )}
      </body>
    </html>
  `;
}

function section(title: string, content: string) {
  return `<section class="card"><h2>${escapeHtml(title)}</h2>${content}</section>`;
}

function list(items: string[]) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}


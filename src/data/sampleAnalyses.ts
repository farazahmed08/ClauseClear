import type { AnalysisResult, DocumentType } from '../types';

type SampleAnalysis = Omit<AnalysisResult, 'sourceFileName' | 'analyzedAt'>;

export const sampleAnalyses: Record<DocumentType, SampleAnalysis> = {
  lease: {
    documentTitle: 'Residential Lease Agreement',
    documentTypeLabel: 'Lease agreement',
    score: 72,
    riskLevel: 'Medium',
    summary:
      'This lease appears to set a 12-month rental term with monthly rent, a security deposit, late fees, and several tenant responsibilities around repairs, access, and early termination.',
    whatThisMeansForYou:
      'You are mainly agreeing to pay rent on time, keep the property in good condition, follow notice rules, and accept certain costs if you leave early or cause damage.',
    obligations: [
      'Pay monthly rent by the due date.',
      'Keep the unit reasonably clean and report damage promptly.',
      'Give written notice before moving out.',
      'Allow landlord access in the situations listed in the lease.',
    ],
    dates: [
      { label: 'Rent due', value: '1st day of each month' },
      { label: 'Late fee starts', value: 'After the 5th day of the month' },
      { label: 'Move-out notice', value: '30 days before leaving' },
    ],
    fees: [
      '$1,850 monthly rent.',
      '$1,850 security deposit.',
      '$75 late fee after the grace period.',
      'Early termination may require two months of rent plus unpaid balances.',
    ],
    riskyClauses: [
      {
        title: 'Indemnification',
        originalClause:
          'Tenant shall indemnify and hold harmless the landlord from any claims, damages, or liabilities arising from tenant’s use of the premises.',
        plainEnglish:
          'If someone makes a claim or there is damage because of something you did in the rental property, you may have to protect or repay the landlord.',
        whyItMatters:
          'This could make you responsible for certain legal or financial claims beyond ordinary rent.',
        askBeforeSigning: 'Can you explain when I would be responsible for these costs?',
      },
      {
        title: 'Automatic renewal',
        originalClause:
          'This lease shall renew on a month-to-month basis unless either party provides timely written notice of non-renewal.',
        plainEnglish:
          'If nobody gives proper notice, the lease may continue automatically after the main term ends.',
        whyItMatters:
          'You may keep owing rent if you miss the notice deadline.',
        askBeforeSigning: 'What exact date do I need to send notice if I do not want renewal?',
      },
    ],
    questionsForLawyer: [
      'Which repair costs are actually my responsibility?',
      'Can the landlord keep any part of the deposit for ordinary wear and tear?',
      'What happens if I need to move before the lease ends?',
    ],
    terms: [
      {
        term: 'Indemnify',
        definition: 'To compensate or protect another person from certain losses or claims.',
      },
      {
        term: 'Hold harmless',
        definition: 'To agree not to hold another party responsible for certain harms or claims.',
      },
      {
        term: 'Security deposit',
        definition: 'Money held by the landlord that may be used for unpaid rent or certain damage.',
      },
    ],
  },
  employment: {
    documentTitle: 'Employment Agreement',
    documentTypeLabel: 'Employment contract',
    score: 68,
    riskLevel: 'Medium',
    summary:
      'This agreement sets compensation, job duties, confidentiality obligations, termination rules, and post-employment restrictions such as non-solicitation or non-compete language.',
    whatThisMeansForYou:
      'You are agreeing not only to perform the job, but also to limits on what you may disclose and, in some cases, what work you may do after leaving.',
    obligations: [
      'Perform the listed duties and follow company policies.',
      'Protect confidential information.',
      'Return company property when employment ends.',
      'Comply with post-employment restrictions where enforceable.',
    ],
    dates: [
      { label: 'Start date', value: 'As stated in the offer section' },
      { label: 'Notice period', value: '14 days written notice' },
      { label: 'Restriction period', value: '12 months after employment ends' },
    ],
    fees: [
      'Base pay is defined in the compensation section.',
      'Bonus eligibility is discretionary unless otherwise stated.',
      'Repayment may apply to certain advances or training costs.',
    ],
    riskyClauses: [
      {
        title: 'Non-compete restriction',
        originalClause:
          'Employee shall not engage in any competing business within the restricted territory for a period of twelve months following termination.',
        plainEnglish:
          'After leaving, you may be limited from working for certain competitors in a certain area for one year.',
        whyItMatters:
          'This may affect your future job options and may depend heavily on local law.',
        askBeforeSigning: 'How broad is the restricted territory, and what jobs would this actually prevent me from taking?',
      },
      {
        title: 'Discretionary bonus',
        originalClause:
          'Any bonus shall be awarded at the sole discretion of the company and shall not be deemed earned until paid.',
        plainEnglish:
          'The company can decide whether to pay a bonus, and you may not have a right to it until it is actually paid.',
        whyItMatters:
          'Expected compensation may be less certain than it first appears.',
        askBeforeSigning: 'What conditions must be met for a bonus to be paid?',
      },
    ],
    questionsForLawyer: [
      'Is the non-compete clause enforceable where I live?',
      'What compensation is guaranteed versus discretionary?',
      'Could I owe money back if I leave early?',
    ],
    terms: [
      {
        term: 'Non-compete',
        definition: 'A restriction on working for certain competitors after employment ends.',
      },
      {
        term: 'Confidential information',
        definition: 'Private company information you agree not to disclose or misuse.',
      },
      {
        term: 'At-will',
        definition: 'Employment that either side may generally end at any time, subject to law.',
      },
    ],
  },
  car: {
    documentTitle: 'Vehicle Finance Agreement',
    documentTypeLabel: 'Car lease / finance contract',
    score: 61,
    riskLevel: 'Medium',
    summary:
      'This contract covers monthly payments, interest, late charges, mileage or use limits, repossession rights, and what may happen if you pay early or default.',
    whatThisMeansForYou:
      'The headline payment is only one part of the deal. Fees, interest, mileage, and default rules can materially change the real cost of the vehicle.',
    obligations: [
      'Make scheduled payments on time.',
      'Keep required insurance in force.',
      'Stay within mileage or usage limits if leasing.',
      'Maintain the vehicle and avoid prohibited uses.',
    ],
    dates: [
      { label: 'Payment due', value: 'Monthly on the contract date' },
      { label: 'Late fee window', value: 'After the grace period listed in the payment section' },
      { label: 'Lease end / maturity', value: 'As stated in the term section' },
    ],
    fees: [
      'Monthly payment plus finance charge or rent charge.',
      'Late fees may apply after the grace period.',
      'Excess mileage and wear charges may apply at return.',
      'Early payoff may not remove every fee.',
    ],
    riskyClauses: [
      {
        title: 'Repossession after default',
        originalClause:
          'Upon default, creditor may declare the entire unpaid balance due and repossess the vehicle where permitted by law.',
        plainEnglish:
          'If you default, the lender may demand the full remaining balance and take back the car where the law allows.',
        whyItMatters:
          'A missed-payment problem can become much larger very quickly.',
        askBeforeSigning: 'What exactly counts as default, and is there any cure period before repossession?',
      },
      {
        title: 'Excess wear',
        originalClause:
          'Lessee shall be responsible for excess wear and use as determined by lessor at lease termination.',
        plainEnglish:
          'At the end of the lease, the company may charge you for wear it considers beyond normal.',
        whyItMatters:
          'Return costs can be uncertain unless the standards are clear.',
        askBeforeSigning: 'Can you show me the written standard for excess wear and common examples?',
      },
    ],
    questionsForLawyer: [
      'What happens if I miss one payment?',
      'Is there a prepayment penalty or payoff fee?',
      'How are excess mileage and wear charges calculated?',
    ],
    terms: [
      {
        term: 'APR',
        definition: 'Annual percentage rate, a yearly measure of borrowing cost.',
      },
      {
        term: 'Default',
        definition: 'A contract breach serious enough to trigger lender remedies.',
      },
      {
        term: 'Residual value',
        definition: 'The estimated value of a leased vehicle at the end of the lease.',
      },
    ],
  },
  loan: {
    documentTitle: 'Personal Loan Agreement',
    documentTypeLabel: 'Loan agreement',
    score: 57,
    riskLevel: 'High',
    summary:
      'This loan agreement sets the amount borrowed, interest, payment schedule, late fees, default triggers, and lender remedies if payments are missed.',
    whatThisMeansForYou:
      'You are agreeing to repay more than the amount borrowed over time, and the consequences of default may extend beyond a single missed payment.',
    obligations: [
      'Repay principal and interest on schedule.',
      'Pay listed fees when triggered.',
      'Keep any promised collateral available if applicable.',
      'Notify the lender of required changes or events.',
    ],
    dates: [
      { label: 'First payment', value: '30 days after funding' },
      { label: 'Regular payment', value: 'Monthly thereafter' },
      { label: 'Maturity date', value: 'As stated in the repayment schedule' },
    ],
    fees: [
      'Interest accrues at the stated APR.',
      'Late fees apply after the grace period.',
      'Returned-payment fees may apply.',
      'Collection costs may be added after default.',
    ],
    riskyClauses: [
      {
        title: 'Acceleration',
        originalClause:
          'Upon default, lender may accelerate the indebtedness and declare all outstanding amounts immediately due and payable.',
        plainEnglish:
          'If you default, the lender may demand the entire remaining loan balance right away.',
        whyItMatters:
          'One default can turn future payments into an immediate lump-sum demand.',
        askBeforeSigning: 'What events trigger acceleration, and do I get a chance to fix the default first?',
      },
      {
        title: 'Collection costs',
        originalClause:
          'Borrower agrees to pay all reasonable costs of collection, including attorneys’ fees, to the extent permitted by law.',
        plainEnglish:
          'If the lender has to collect, you may also owe certain collection costs and legal fees where allowed.',
        whyItMatters:
          'The debt can grow beyond principal and interest after default.',
        askBeforeSigning: 'What collection costs could be added, and how are they calculated?',
      },
    ],
    questionsForLawyer: [
      'What exactly triggers default under this loan?',
      'Can the lender accelerate the balance after one missed payment?',
      'Are there penalties if I pay early?',
    ],
    terms: [
      {
        term: 'Acceleration',
        definition: 'A lender’s right to demand the full balance early after certain defaults.',
      },
      {
        term: 'Principal',
        definition: 'The amount borrowed before interest and fees.',
      },
      {
        term: 'Collateral',
        definition: 'Property pledged to secure repayment of a debt.',
      },
    ],
  },
};


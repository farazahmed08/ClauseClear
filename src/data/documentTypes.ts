import type { DocumentType } from '../types';

interface DocumentTypeOption {
  id: DocumentType;
  icon: string;
  title: string;
  description: string;
}

export const documentTypes: DocumentTypeOption[] = [
  {
    id: 'lease',
    icon: '🏠',
    title: 'Lease agreement',
    description: 'Rent, deposit, late fees, repairs, renewals, and early termination.',
  },
  {
    id: 'employment',
    icon: '💼',
    title: 'Employment contract',
    description: 'Pay, duties, non-compete terms, termination, and benefits.',
  },
  {
    id: 'car',
    icon: '🚗',
    title: 'Car contract',
    description: 'Payment terms, fees, mileage, early payoff, and repossession risk.',
  },
  {
    id: 'loan',
    icon: '💳',
    title: 'Loan agreement',
    description: 'Interest, payment schedule, penalties, default, and collateral.',
  },
];


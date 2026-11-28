type invoiceStatus = 'paid' | 'pending';

export interface Invoice {
  id: number;
  amount: number;
  status: invoiceStatus;
  issueDate: string;
  dueDate: string;
  customer: {
    id: number;
    name: string;
    email: string;
  };
}

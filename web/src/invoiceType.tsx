type invoiceStatus = 'paid' | 'pending';

interface customer {
  name: string;
  email: string;
}

export interface Invoice {
  id: number;
  amount: number;
  status: invoiceStatus;
  issueDate: string;
  dueDate: string;
  customer: customer;
}

export interface BankAccount {
  accountNumber: number;
  title: string;
  Type: string;
  balance: number;
  currency: string;
  transactions: transaction[];
}

export interface transaction {
  type: 'debit' | 'credit';
  description: string;
  amount: number;
}
export const MOCK_ACCOUNTS: BankAccount[] = [
  {
    accountNumber: 100001,
    title: 'Savings Account',
    Type: 'Savings',
    balance: 7032,
    currency: 'ZAR',
    transactions: [
      { type: 'credit', description: 'Salary Deposit', amount: 5000 },
      { type: 'debit', description: 'Groceries', amount: 1200 },
      { type: 'debit', description: 'Electricity Bill', amount: 450 },
      { type: 'credit', description: 'Freelance Payment', amount: 2200 },
      { type: 'debit', description: 'Transport', amount: 300 },
      { type: 'credit', description: 'Cash Deposit', amount: 1500 },
      { type: 'debit', description: 'Restaurant', amount: 700 },
      { type: 'credit', description: 'Refund', amount: 800 },
      { type: 'debit', description: 'Streaming Subscription', amount: 250 },
      { type: 'credit', description: 'Bonus', amount: 1200 },
    ],
  },
  {
    accountNumber: 100002,
    title: 'Credit Card',
    Type: 'Cheque',
    balance: -3100,
    currency: 'USD',
    transactions: [
      { type: 'credit', description: 'Payment Received', amount: 3000 },
      { type: 'debit', description: 'Online Shopping', amount: 150 },
      { type: 'debit', description: 'Fuel', amount: 220 },
      { type: 'debit', description: 'Coffee Shop', amount: 75 },
      { type: 'credit', description: 'Partial Payment', amount: 1800 },
      { type: 'debit', description: 'Electronics Purchase', amount: 600 },
      { type: 'debit', description: 'Parking Fee', amount: 90 },
      { type: 'credit', description: 'Refund', amount: 500 },
      { type: 'debit', description: 'Gym Membership', amount: 200 },
      { type: 'credit', description: 'Cashback Reward', amount: 750 },
    ],
  },
  {
    accountNumber: 100003,
    title: 'Business Account',
    Type: 'Business',
    balance: 14000,
    currency: 'JPY',
    transactions: [
      { type: 'credit', description: 'Client Payment A', amount: 20000 },
      { type: 'debit', description: 'Office Rent', amount: 5000 },
      { type: 'credit', description: 'Client Payment B', amount: 12000 },
      { type: 'debit', description: 'Salaries', amount: 3500 },
      { type: 'debit', description: 'Software Licenses', amount: 2200 },
      { type: 'credit', description: 'Consulting Income', amount: 8000 },
      { type: 'debit', description: 'Stationery', amount: 1500 },
      { type: 'credit', description: 'Project Payment', amount: 6000 },
      { type: 'debit', description: 'Marketing', amount: 4200 },
      { type: 'credit', description: 'Investment Return', amount: 10000 },
    ],
  },
];
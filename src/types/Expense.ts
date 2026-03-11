export type Category = 'Food' | 'Transport' | 'Shopping' | 'Entertainment' | 'Other';

export interface Expense {
    id: string;
    title: string;
    category: Category;
    amount: number;
    date: string; // ISO string
}

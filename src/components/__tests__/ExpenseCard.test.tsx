import React from 'react';
import { render } from '@testing-library/react-native';
import { ExpenseCard } from '../ExpenseCard';
import { Expense } from '../../types/Expense';

const mockExpense: Expense = {
    id: '1',
    title: 'Pizza',
    amount: 500,
    category: 'Food',
    date: '2023-01-01T10:00:00Z',
};

describe('ExpenseCard', () => {
    it('renders expense details correctly', () => {
        const { getByText } = render(
            <ExpenseCard expense={mockExpense} onDelete={jest.fn()} onEdit={jest.fn()} />
        );

        expect(getByText('Pizza')).toBeTruthy();
        expect(getByText('Food')).toBeTruthy();
        expect(getByText('₹500')).toBeTruthy();
    });

    it('renders different colors for different categories (smoke test)', () => {
        const { getByText } = render(
            <ExpenseCard expense={{ ...mockExpense, category: 'Transport' }} onDelete={jest.fn()} onEdit={jest.fn()} />
        );
        expect(getByText('Transport')).toBeTruthy();
    });
});

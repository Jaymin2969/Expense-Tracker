import React from 'react';
import { render } from '@testing-library/react-native';
import { SummaryCard } from '../SummaryCard';

describe('SummaryCard', () => {
    it('renders total balance correctly', () => {
        const { getByText } = render(<SummaryCard total={1500} topCategory="Food" />);
        expect(getByText('Total Spending')).toBeTruthy();
        expect(getByText('₹1,500')).toBeTruthy();
    });

    it('renders top category correctly', () => {
        const { getByText } = render(<SummaryCard total={1500} topCategory="Food" />);
        expect(getByText('Top Category')).toBeTruthy();
        expect(getByText('Food')).toBeTruthy();
    });

    it('renders fallback for no category', () => {
        const { getByText } = render(<SummaryCard total={0} topCategory="N/A" />);
        expect(getByText('N/A')).toBeTruthy();
    });
});

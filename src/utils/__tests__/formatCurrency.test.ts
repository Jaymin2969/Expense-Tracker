import { formatCurrency } from '../formatCurrency';

describe('formatCurrency', () => {
    it('formats positive numbers correctly in INR', () => {
        expect(formatCurrency(1000)).toBe('₹1,000');
        expect(formatCurrency(50000)).toBe('₹50,000');
        expect(formatCurrency(1234.56)).toBe('₹1,235');
    });

    it('handles zero correctly', () => {
        expect(formatCurrency(0)).toBe('₹0');
    });

    it('handles small decimals correctly', () => {
        expect(formatCurrency(0.5)).toBe('₹1');
        expect(formatCurrency(0.99)).toBe('₹1');
    });

    it('formats large numbers correctly', () => {
        expect(formatCurrency(1000000)).toBe('₹10,00,000');
    });
});

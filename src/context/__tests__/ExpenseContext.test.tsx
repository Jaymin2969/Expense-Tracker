import React from 'react';
import { render, act, waitFor, fireEvent } from '@testing-library/react-native';
import { ExpenseProvider, useExpenses } from '../ExpenseContext';
import { Text, TouchableOpacity, View } from 'react-native';
import { storageService } from '../../services/storageService';

jest.mock('../../services/storageService');

const TestComponent = () => {
    const { expenses, addExpense, deleteExpense, loading } = useExpenses();
    if (loading) return <Text>Loading...</Text>;
    return (
        <View>
            <Text testID="expense-count">{expenses.length}</Text>
            <TouchableOpacity
                testID="add-button"
                onPress={() => addExpense({ title: 'Test', amount: 100, category: 'Food' })}
            />
            {expenses.map((e) => (
                <TouchableOpacity key={e.id} testID={`delete-${e.id}`} onPress={() => deleteExpense(e.id)} />
            ))}
        </View>
    );
};

describe('ExpenseContext', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        (storageService.loadExpenses as jest.Mock).mockResolvedValue([]);
    });

    it('provides the initial state correctly', async () => {
        const { getByTestId, queryByText } = render(
            <ExpenseProvider>
                <TestComponent />
            </ExpenseProvider>
        );

        await waitFor(() => expect(queryByText('Loading...')).toBeNull());
        expect(getByTestId('expense-count').props.children).toBe(0);
    });

    it('adds an expense correctly', async () => {
        const { getByTestId, queryByText } = render(
            <ExpenseProvider>
                <TestComponent />
            </ExpenseProvider>
        );

        await waitFor(() => expect(queryByText('Loading...')).toBeNull());

        await act(async () => {
            fireEvent.press(getByTestId('add-button'));
        });

        expect(getByTestId('expense-count').props.children).toBe(1);
        expect(storageService.saveExpenses).toHaveBeenCalled();
    });
});

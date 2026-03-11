import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Expense } from '../types/Expense';
import { storageService } from '../services/storageService';

interface ExpenseContextType {
    expenses: Expense[];
    loading: boolean;
    addExpense: (expense: Omit<Expense, 'id' | 'date'>) => Promise<void>;
    deleteExpense: (id: string) => Promise<void>;
    updateExpense: (id: string, updatedExpense: Partial<Expense>) => Promise<void>;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const init = async () => {
            const data = await storageService.loadExpenses();
            setExpenses(data);
            setLoading(false);
        };
        init();
    }, []);

    const addExpense = async (expense: Omit<Expense, 'id' | 'date'>) => {
        const newExpense: Expense = {
            ...expense,
            id: Math.random().toString(36).substr(2, 9),
            date: new Date().toISOString(),
        };
        const updated = [newExpense, ...expenses];
        setExpenses(updated);
        await storageService.saveExpenses(updated);
    };

    const deleteExpense = async (id: string) => {
        const updated = expenses.filter((e) => e.id !== id);
        setExpenses(updated);
        await storageService.saveExpenses(updated);
    };

    const updateExpense = async (id: string, updatedExpense: Partial<Expense>) => {
        const updated = expenses.map((e) => (e.id === id ? { ...e, ...updatedExpense } : e));
        setExpenses(updated);
        await storageService.saveExpenses(updated);
    };

    return (
        <ExpenseContext.Provider value={{ expenses, loading, addExpense, deleteExpense, updateExpense }}>
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpenses = () => {
    const context = useContext(ExpenseContext);
    if (context === undefined) {
        throw new Error('useExpenses must be used within an ExpenseProvider');
    }
    return context;
};

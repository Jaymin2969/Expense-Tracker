import React, { createContext, useState, useContext } from 'react';

const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
    const [expenses, setExpenses] = useState([
        { id: '1', title: 'Groceries', amount: 45.50, category: 'Food', date: new Date().toISOString() },
        { id: '2', title: 'Gas', amount: 60.00, category: 'Transport', date: new Date().toISOString() },
    ]);

    const addExpense = (expense) => {
        setExpenses((prev) => [{ ...expense, id: Math.random().toString(), date: new Date().toISOString() }, ...prev]);
    };

    const totalExpenses = expenses.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    return (
        <ExpenseContext.Provider value={{ expenses, addExpense, totalExpenses }}>
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpenses = () => useContext(ExpenseContext);

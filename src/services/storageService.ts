import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense } from '../types/Expense';

const STORAGE_KEY = '@expenses_data';

export const storageService = {
    async saveExpenses(expenses: Expense[]): Promise<void> {
        try {
            const jsonValue = JSON.stringify(expenses);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
        } catch (e) {
            console.error('Error saving expenses', e);
        }
    },

    async loadExpenses(): Promise<Expense[]> {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error loading expenses', e);
            return [];
        }
    },
};

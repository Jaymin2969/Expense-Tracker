import AsyncStorage from '@react-native-async-storage/async-storage';
import { storageService } from '../storageService';
import { Expense } from '../../types/Expense';

const mockExpenses: Expense[] = [
    {
        id: '1',
        title: 'Coffee',
        amount: 150,
        category: 'Food',
        date: '2023-01-01T10:00:00Z',
    },
];

describe('storageService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('saves expenses to AsyncStorage', async () => {
        await storageService.saveExpenses(mockExpenses);
        expect(AsyncStorage.setItem).toHaveBeenCalledWith(
            '@expenses_data',
            JSON.stringify(mockExpenses)
        );
    });

    it('loads expenses from AsyncStorage', async () => {
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(mockExpenses));
        const result = await storageService.loadExpenses();
        expect(AsyncStorage.getItem).toHaveBeenCalledWith('@expenses_data');
        expect(result).toEqual(mockExpenses);
    });

    it('returns an empty array if no expenses are found', async () => {
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
        const result = await storageService.loadExpenses();
        expect(result).toEqual([]);
    });

    it('handles JSON parse errors gracefully', async () => {
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue('invalid-json');
        const result = await storageService.loadExpenses();
        expect(result).toEqual([]);
    });
});

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { Expense } from '../types/Expense';
import { theme } from '../utils/theme';
import { formatCurrency } from '../utils/formatCurrency';
import { Trash2 } from 'lucide-react-native';

interface ExpenseCardProps {
    expense: Expense;
    onDelete: (id: string) => void;
    onPress: (expense: Expense) => void;
}

export const ExpenseCard: React.FC<ExpenseCardProps> = ({ expense, onDelete, onPress }) => {
    return (
        <Animated.View
            entering={FadeInRight}
            exiting={FadeOutLeft}
            style={styles.container}
        >
            <TouchableOpacity
                style={styles.content}
                onPress={() => onPress(expense)}
                activeOpacity={0.7}
            >
                <View style={styles.info}>
                    <Text style={styles.title}>{expense.title}</Text>
                    <Text style={styles.category}>{expense.category}</Text>
                </View>
                <View style={styles.rightAction}>
                    <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
                    <TouchableOpacity onPress={() => onDelete(expense.id)} style={styles.deleteButton}>
                        <Trash2 size={18} color={theme.colors.error} />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        alignItems: 'center',
    },
    info: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: theme.colors.text,
    },
    category: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        marginTop: 2,
    },
    rightAction: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    amount: {
        fontSize: 16,
        fontWeight: 'Bold',
        color: theme.colors.secondary,
        marginRight: 12,
    },
    deleteButton: {
        padding: 8,
    },
});

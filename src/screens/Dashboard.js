import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';
import { theme } from '../styles/theme';

export default function Dashboard({ navigation }) {
    const { expenses, totalExpenses } = useExpenses();

    const renderItem = ({ item }) => (
        <View style={styles.expenseItem}>
            <View>
                <Text style={styles.expenseTitle}>{item.title}</Text>
                <Text style={styles.expenseCategory}>{item.category}</Text>
            </View>
            <Text style={styles.expenseAmount}>${parseFloat(item.amount).toFixed(2)}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Dashboard</Text>
            </View>

            <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Total Spent</Text>
                <Text style={styles.summaryAmount}>${totalExpenses.toFixed(2)}</Text>
            </View>

            <FlatList
                data={expenses}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No expenses yet. Add one!</Text>
                }
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddExpense')}
            >
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        paddingHorizontal: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: theme.colors.text,
    },
    summaryCard: {
        backgroundColor: theme.colors.primary,
        marginHorizontal: theme.spacing.lg,
        padding: theme.spacing.xl,
        borderRadius: theme.roundness,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 5,
        marginBottom: theme.spacing.lg,
    },
    summaryLabel: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 16,
        fontWeight: '600',
    },
    summaryAmount: {
        color: '#fff',
        fontSize: 36,
        fontWeight: '800',
        marginTop: theme.spacing.xs,
    },
    listContent: {
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: 100,
    },
    expenseItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.colors.card,
        padding: theme.spacing.md,
        borderRadius: theme.roundness,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    expenseTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: theme.colors.text,
    },
    expenseCategory: {
        fontSize: 13,
        color: theme.colors.textSecondary,
        marginTop: 2,
    },
    expenseAmount: {
        fontSize: 16,
        fontWeight: '800',
        color: theme.colors.primary,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: theme.colors.textSecondary,
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.secondary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: theme.colors.secondary,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    fabIcon: {
        color: '#fff',
        fontSize: 30,
        fontWeight: '600',
    },
});

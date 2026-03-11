import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    SafeAreaView,
    TextInput,
    ScrollView,
    Dimensions,
} from 'react-native';
import { useExpenses } from '../hooks/useExpenses';
import { SummaryCard } from '../components/SummaryCard';
import { ExpenseCard } from '../components/ExpenseCard';
import { CategoryChip } from '../components/CategoryChip';
import { AnimatedFAB } from '../components/AnimatedFAB';
import { theme } from '../utils/theme';
import { Search } from 'lucide-react-native';
import { Category, Expense } from '../types/Expense';
import { PieChart } from 'react-native-chart-kit';

const categories: (Category | 'All')[] = ['All', 'Food', 'Transport', 'Shopping', 'Entertainment', 'Other'];

export const DashboardScreen = ({ navigation }: any) => {
    const { expenses, deleteExpense, loading } = useExpenses();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<(Category | 'All')>('All');

    const filteredExpenses = useMemo(() => {
        return expenses.filter((e) => {
            const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [expenses, search, selectedCategory]);

    const totalSpent = useMemo(() => {
        return expenses.reduce((sum, e) => sum + e.amount, 0);
    }, [expenses]);

    const chartData = useMemo(() => {
        const dataMap: Record<string, number> = {};
        expenses.forEach((e) => {
            dataMap[e.category] = (dataMap[e.category] || 0) + e.amount;
        });

        const colors = [
            '#4f46e5',
            '#2ecc71',
            '#f59e0b',
            '#ec4899',
            '#6366f1',
        ];

        return Object.keys(dataMap).map((key, index) => ({
            name: key,
            population: dataMap[key],
            color: colors[index % colors.length],
            legendFontColor: theme.colors.textSecondary,
            legendFontSize: 12,
        }));
    }, [expenses]);

    const topCategory = useMemo(() => {
        if (expenses.length === 0) return '';
        const dataMap: Record<string, number> = {};
        expenses.forEach((e) => {
            dataMap[e.category] = (dataMap[e.category] || 0) + e.amount;
        });
        return Object.keys(dataMap).reduce((a, b) => (dataMap[a] > dataMap[b] ? a : b));
    }, [expenses]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.greeting}>Financial Overview</Text>
                <Text style={styles.subGreeting}>Track your daily expenses</Text>
            </View>

            <FlatList
                data={filteredExpenses}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={
                    <>
                        <SummaryCard total={totalSpent} topCategory={topCategory} />

                        {expenses.length > 0 && (
                            <View style={styles.chartContainer}>
                                <Text style={styles.sectionTitle}>Spending Breakdown</Text>
                                <PieChart
                                    data={chartData}
                                    width={Dimensions.get('window').width - 64}
                                    height={180}
                                    chartConfig={{
                                        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                                    }}
                                    accessor="population"
                                    backgroundColor="transparent"
                                    paddingLeft="15"
                                    absolute
                                />
                            </View>
                        )}

                        <View style={styles.searchContainer}>
                            <Search size={20} color={theme.colors.textSecondary} style={styles.searchIcon} />
                            <TextInput
                                placeholder="Search expenses..."
                                style={styles.searchInput}
                                value={search}
                                onChangeText={setSearch}
                            />
                        </View>

                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterList}>
                            {categories.map((cat) => (
                                <CategoryChip
                                    key={cat}
                                    label={cat}
                                    selected={selectedCategory === cat}
                                    onPress={() => setSelectedCategory(cat)}
                                />
                            ))}
                        </ScrollView>

                        <Text style={styles.sectionTitle}>Recent Transactions</Text>
                    </>
                }
                renderItem={({ item }) => (
                    <ExpenseCard
                        expense={item}
                        onDelete={deleteExpense}
                        onPress={(e) => navigation.navigate('AddExpense', { expense: e })}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyTitle}>💸 No Expenses Yet</Text>
                        <Text style={styles.emptySubtitle}>Track your daily spending and insights will appear here.</Text>
                    </View>
                }
                contentContainerStyle={styles.listContent}
            />

            <AnimatedFAB onPress={() => navigation.navigate('AddExpense')} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        padding: 24,
        paddingBottom: 8,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'Bold',
        color: theme.colors.text,
    },
    subGreeting: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        marginTop: 4,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 100,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 14,
        color: theme.colors.text,
    },
    filterList: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: 16,
    },
    chartContainer: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.lg,
        padding: 16,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 60,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: 'Bold',
        color: theme.colors.text,
    },
    emptySubtitle: {
        fontSize: 14,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        paddingHorizontal: 40,
        marginTop: 8,
    },
});

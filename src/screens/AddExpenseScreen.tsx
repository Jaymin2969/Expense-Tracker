import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { useExpenses } from '../hooks/useExpenses';
import { theme } from '../utils/theme';
import { Category } from '../types/Expense';
import * as Haptics from 'expo-haptics';
import { ChevronLeft } from 'lucide-react-native';

const categories: Category[] = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Other'];

export const AddExpenseScreen = ({ navigation, route }: any) => {
    const { addExpense, updateExpense } = useExpenses();
    const editingExpense = route.params?.expense;

    const { control, handleSubmit, setValue, formState: { errors } } = useForm({
        defaultValues: {
            title: editingExpense?.title || '',
            amount: editingExpense?.amount?.toString() || '',
            category: editingExpense?.category || 'Food' as Category,
        }
    });

    const onSubmit = async (data: any) => {
        try {
            if (editingExpense) {
                await updateExpense(editingExpense.id, {
                    title: data.title,
                    amount: Number(data.amount),
                    category: data.category,
                });
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            } else {
                await addExpense({
                    title: data.title,
                    amount: Number(data.amount),
                    category: data.category,
                });
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            }
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Something went wrong while saving.');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ChevronLeft size={24} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.title}>{editingExpense ? 'Edit Expense' : 'Add Expense'}</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>What did you spend on?</Text>
                    <Controller
                        control={control}
                        rules={{ required: 'Title is required' }}
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                style={[styles.input, errors.title && styles.inputError]}
                                placeholder="e.g. Starbucks Coffee"
                                value={value}
                                onChangeText={onChange}
                            />
                        )}
                        name="title"
                    />
                    {errors.title && <Text style={styles.errorText}>{errors.title.message}</Text>}

                    <Text style={styles.label}>How much?</Text>
                    <Controller
                        control={control}
                        rules={{
                            required: 'Amount is required',
                            min: { value: 1, message: 'Amount must be greater than 0' }
                        }}
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                style={[styles.input, errors.amount && styles.inputError, styles.amountInput]}
                                placeholder="0"
                                keyboardType="numeric"
                                value={value}
                                onChangeText={onChange}
                            />
                        )}
                        name="amount"
                    />
                    {errors.amount && <Text style={styles.errorText}>{errors.amount.message}</Text>}

                    <Text style={styles.label}>Category</Text>
                    <View style={styles.categoryGrid}>
                        {categories.map((cat) => (
                            <Controller
                                key={cat}
                                control={control}
                                name="category"
                                render={({ field: { onChange, value } }) => (
                                    <TouchableOpacity
                                        onPress={() => {
                                            onChange(cat);
                                            Haptics.selectionAsync();
                                        }}
                                        style={[
                                            styles.categoryButton,
                                            value === cat && styles.categoryButtonSelected
                                        ]}
                                    >
                                        <Text style={[
                                            styles.categoryText,
                                            value === cat && styles.categoryTextSelected
                                        ]}>{cat}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                        ))}
                    </View>

                    <TouchableOpacity
                        style={styles.saveButton}
                        onPress={handleSubmit(onSubmit)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.saveButtonText}>{editingExpense ? 'Update Expense' : 'Save Expense'}</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
    },
    backButton: {
        padding: 8,
        marginRight: 8,
        marginLeft: -8,
    },
    title: {
        fontSize: 20,
        fontWeight: 'Bold',
        color: theme.colors.text,
    },
    form: {
        padding: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.textSecondary,
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.borderRadius.md,
        padding: 16,
        fontSize: 16,
        color: theme.colors.text,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    inputError: {
        borderColor: theme.colors.error,
    },
    amountInput: {
        fontSize: 24,
        fontWeight: 'Bold',
        color: theme.colors.primary,
    },
    errorText: {
        color: theme.colors.error,
        fontSize: 12,
        marginTop: 4,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
    },
    categoryButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: theme.colors.card,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    categoryButtonSelected: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    categoryText: {
        fontSize: 14,
        color: theme.colors.text,
        fontWeight: '500',
    },
    categoryTextSelected: {
        color: '#ffffff',
    },
    saveButton: {
        backgroundColor: theme.colors.primary,
        padding: 18,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginTop: 40,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    saveButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'Bold',
    },
});

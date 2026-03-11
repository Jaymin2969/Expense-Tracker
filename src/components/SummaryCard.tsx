import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../utils/theme';
import { formatCurrency } from '../utils/formatCurrency';
import { LinearGradient } from 'expo-linear-gradient';

interface SummaryCardProps {
    total: number;
    topCategory: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ total, topCategory }) => {
    return (
        <LinearGradient
            colors={[theme.colors.primary, theme.colors.primaryLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <View>
                <Text style={styles.label}>Total Spending</Text>
                <Text style={styles.amount}>{formatCurrency(total)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.footer}>
                <Text style={styles.footerLabel}>Top Category</Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{topCategory || 'None'}</Text>
                </View>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 24,
        borderRadius: theme.borderRadius.lg,
        marginBottom: 24,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    label: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    amount: {
        color: '#ffffff',
        fontSize: 32,
        fontWeight: 'Bold',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 16,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
    },
    badge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    badgeText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: '700',
    },
});

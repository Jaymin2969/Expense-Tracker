import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../utils/theme';

interface CategoryChipProps {
    label: string;
    selected: boolean;
    onPress: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({ label, selected, onPress }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.container,
                selected && styles.selectedContainer
            ]}
        >
            <Text style={[
                styles.label,
                selected && styles.selectedLabel
            ]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(79, 70, 229, 0.05)',
        marginRight: 8,
        borderWidth: 1,
        borderColor: 'rgba(79, 70, 229, 0.1)',
    },
    selectedContainer: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.primary,
    },
    selectedLabel: {
        color: '#ffffff',
    },
});

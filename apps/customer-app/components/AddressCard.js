import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const ADDRESS_ICONS = {
    Home: 'home',
    Work: 'briefcase',
    Other: 'location',
};

export const AddressCard = ({ address, onEdit, onDelete, onSelect, isSelected }) => {
    const { isDark } = useThemeStore();
    const colors = isDark ? darkColors : lightColors;

    const icon = ADDRESS_ICONS[address.type] || 'location';

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onSelect?.(address)}
            style={[
                styles.container,
                {
                    backgroundColor: colors.surface,
                    borderColor: isSelected ? colors.primary : colors.border,
                    borderWidth: isSelected ? 2 : 1,
                },
            ]}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.typeContainer}>
                    <View style={[styles.iconContainer, { backgroundColor: colors.primary + '15' }]}>
                        <Ionicons name={icon} size={18} color={colors.primary} />
                    </View>
                    <Text style={[styles.type, { color: colors.textPrimary }]}>
                        {address.type}
                    </Text>
                    {address.isDefault && (
                        <View style={[styles.defaultBadge, { backgroundColor: colors.success + '15' }]}>
                            <Text style={[styles.defaultText, { color: colors.success }]}>Default</Text>
                        </View>
                    )}
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity
                        onPress={() => onEdit?.(address)}
                        style={styles.actionButton}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons name="pencil" size={18} color={colors.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => onDelete?.(address)}
                        style={styles.actionButton}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons name="trash-outline" size={18} color={colors.error} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Address Details */}
            {address.name && (
                <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>
                    {address.name}
                </Text>
            )}

            <Text style={[styles.address, { color: colors.textSecondary }]} numberOfLines={2}>
                {address.address}
            </Text>

            {address.landmark && (
                <View style={styles.landmarkContainer}>
                    <Ionicons name="navigate" size={14} color={colors.textSecondary} />
                    <Text style={[styles.landmark, { color: colors.textSecondary }]} numberOfLines={1}>
                        {address.landmark}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginBottom: spacing.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    typeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.sm,
    },
    type: {
        fontSize: 16,
        fontWeight: '700',
    },
    defaultBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: borderRadius.sm,
        marginLeft: spacing.sm,
    },
    defaultText: {
        fontSize: 11,
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    actionButton: {
        padding: spacing.xs,
    },
    name: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: spacing.xs,
    },
    address: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: spacing.xs,
    },
    landmarkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        marginTop: spacing.xs,
    },
    landmark: {
        fontSize: 13,
        flex: 1,
    },
});

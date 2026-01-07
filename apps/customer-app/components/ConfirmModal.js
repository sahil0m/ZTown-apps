import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';
import { PrimaryButton } from './PrimaryButton';

export const ConfirmModal = ({
    visible,
    onClose,
    onConfirm,
    title = 'Confirm',
    message = 'Are you sure?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    confirmVariant = 'primary',
    icon = 'alert-circle-outline',
    iconColor = null
}) => {
    const { isDark } = useThemeStore();
    const colors = isDark ? darkColors : lightColors;

    if (!visible) return null;

    return (
        <View style={styles.overlay}>
            <TouchableOpacity
                activeOpacity={1}
                style={styles.backdrop}
                onPress={onClose}
            />
            <Animated.View
                entering={Platform.OS === 'web' ? undefined : FadeInDown.duration(300)}
                style={[styles.modalContainer, { backgroundColor: colors.surface }]}
            >
                <View style={[styles.iconContainer, { backgroundColor: (iconColor || colors.primary) + '15' }]}>
                    <Ionicons name={icon} size={32} color={iconColor || colors.primary} />
                </View>

                <Text style={[styles.title, { color: colors.textPrimary }]}>
                    {title}
                </Text>

                <Text style={[styles.message, { color: colors.textSecondary }]}>
                    {message}
                </Text>

                <View style={styles.buttonContainer}>
                    <PrimaryButton
                        title={cancelText}
                        onPress={onClose}
                        variant="outline"
                        style={styles.button}
                    />
                    <PrimaryButton
                        title={confirmText}
                        onPress={() => {
                            onConfirm();
                            onClose();
                        }}
                        variant={confirmVariant}
                        style={styles.button}
                    />
                </View>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.lg,
        zIndex: 1000,
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
    },
    modalContainer: {
        width: '100%',
        maxWidth: 400,
        borderRadius: borderRadius.xl,
        padding: spacing.xl,
        alignItems: 'center',
        ...Platform.select({
            web: {
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
            },
            default: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.3,
                shadowRadius: 20,
                elevation: 20,
            },
        }),
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    message: {
        fontSize: 15,
        textAlign: 'center',
        marginBottom: spacing.xl,
        lineHeight: 22,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: spacing.md,
        width: '100%',
    },
    button: {
        flex: 1,
    },
});

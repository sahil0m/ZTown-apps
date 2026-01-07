import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuthStore } from '../../store/useAuthStore';
import { useAddressStore } from '../../store/useAddressStore';
import { useThemeStore } from '../../store/useThemeStore';
import { useLocationStore } from '../../store/useLocationStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { PrimaryButton } from '../../components/PrimaryButton';
import { showToast } from '../../components/Toast';

export const LocationPermissionScreen = ({ navigation }) => {
    const { isDark } = useThemeStore();
    const { isAuthenticated } = useAuthStore();
    const { setGuestAddress } = useAddressStore();
    const { getCurrentLocation, requestPermission } = useLocationStore();
    const colors = isDark ? darkColors : lightColors;
    const [loading, setLoading] = useState(false);

    const handleUseCurrentLocation = async () => {
        setLoading(true);
        try {
            const location = await getCurrentLocation();
            if (location) {
                // Navigate to Add Address screen with detected location
                // User can verify and correct if needed (important for Web accuracy issues)
                navigation.replace('AddEditAddress', {
                    autoFill: true,
                    location: {
                        latitude: location.latitude || location.coords?.latitude,
                        longitude: location.longitude || location.coords?.longitude,
                        address: location.address
                    },
                    showVerificationPrompt: true, // Show "Is this correct?" prompt
                });
            } else {
                showToast('Could not detect location. Please search manually.', 'error');
                navigation.navigate('LocationSearch');
            }
        } catch (error) {
            console.error('Location detection error:', error);
            showToast('Location access denied. Please search manually.', 'error');
            navigation.navigate('LocationSearch');
        } finally {
            setLoading(false);
        }
    };

    const handleSearchManually = () => {
        navigation.navigate('LocationSearch');
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <View style={styles.content}>
                {/* Illustration */}
                <View style={[styles.illustrationContainer, { backgroundColor: colors.primary + '10' }]}>
                    <LinearGradient
                        colors={[colors.primary + '20', colors.primary + '05']}
                        style={styles.gradient}
                    >
                        <Ionicons name="location" size={120} color={colors.primary} />
                    </LinearGradient>
                </View>

                {/* Title */}
                <Text style={[styles.title, { color: colors.textPrimary }]}>
                    Enable Location Services
                </Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                    We need your location to show nearby stores and provide accurate delivery estimates
                </Text>

                {/* Benefits */}
                <View style={styles.benefits}>
                    {[
                        { icon: 'flash', text: 'Faster delivery' },
                        { icon: 'storefront', text: 'Nearby stores' },
                        { icon: 'time', text: 'Accurate ETA' },
                    ].map((benefit, index) => (
                        <View key={index} style={styles.benefitItem}>
                            <View style={[styles.benefitIcon, { backgroundColor: colors.primary + '15' }]}>
                                <Ionicons name={benefit.icon} size={20} color={colors.primary} />
                            </View>
                            <Text style={[styles.benefitText, { color: colors.textSecondary }]}>
                                {benefit.text}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* Actions */}
            <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
                <PrimaryButton
                    title={loading ? 'Detecting Location...' : 'Use Current Location'}
                    onPress={handleUseCurrentLocation}
                    loading={loading}
                    icon={<Ionicons name="navigate" size={20} color="#FFFFFF" />}
                    fullWidth
                    style={styles.primaryButton}
                />
                <TouchableOpacity
                    onPress={handleSearchManually}
                    style={styles.manualButton}
                    disabled={loading}
                >
                    <Ionicons name="search" size={20} color={colors.primary} />
                    <Text style={[styles.manualText, { color: colors.primary }]}>
                        Search Location Manually
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: spacing.xl,
        justifyContent: 'center',
        alignItems: 'center',
    },
    illustrationContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        marginBottom: spacing.xl * 2,
        overflow: 'hidden',
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 15,
        lineHeight: 22,
        textAlign: 'center',
        marginBottom: spacing.xl * 2,
    },
    benefits: {
        width: '100%',
        gap: spacing.md,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    benefitIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    benefitText: {
        fontSize: 15,
        fontWeight: '500',
    },
    footer: {
        padding: spacing.lg,
        borderTopWidth: 1,
        gap: spacing.md,
    },
    primaryButton: {
        marginBottom: spacing.sm,
    },
    manualButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.md,
        gap: spacing.sm,
    },
    manualText: {
        fontSize: 16,
        fontWeight: '600',
    },
});

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { useAddressStore } from '../store/useAddressStore';
import { useLocationStore } from '../store/useLocationStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

export const LocationHeader = ({ style }) => {
    const navigation = useNavigation();
    const { isDark } = useThemeStore();
    const { user, isAuthenticated } = useAuthStore();
    const { selectedAddress, addresses, fetchAddresses } = useAddressStore();
    const { loading: locationLoading } = useLocationStore();
    const colors = isDark ? darkColors : lightColors;

    useEffect(() => {
        if (isAuthenticated && user?.uid && addresses.length === 0) {
            fetchAddresses(user.uid);
        }
    }, [isAuthenticated, user?.uid]);

    const handleLocationPress = () => {
        if (isAuthenticated) {
            navigation.navigate('AddressSelect');
        } else {
            navigation.navigate('LocationPermission');
        }
    };

    const getDisplayAddress = () => {
        if (locationLoading) {
            return {
                title: 'Detecting...',
                subtitle: 'Fetching location...',
                caption: 'LOCATING'
            };
        }

        if (selectedAddress) {
            const addressParts = selectedAddress.address.split(',');
            return {
                title: selectedAddress.name === 'Guest' ? (addressParts[0] || 'Current Location') : selectedAddress.name,
                subtitle: selectedAddress.address,
                caption: 'DELIVERY IN 15 MINS'
            };
        }
        return {
            title: 'Set Location',
            subtitle: 'Select delivery location',
            caption: 'SETUP DELIVERY'
        };
    };

    const { title, subtitle, caption } = getDisplayAddress();

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleLocationPress}
            style={[styles.container, { backgroundColor: 'transparent' }, style]}
        >
            <View style={styles.content}>
                <View style={styles.textContainer}>
                    <Text style={[styles.caption, { color: colors.primary }]}>
                        {caption}
                    </Text>
                    <View style={styles.titleRow}>
                        <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
                            {title}
                        </Text>
                        <Ionicons name="caret-down-sharp" size={14} color={colors.textPrimary} style={{ marginTop: 2 }} />
                    </View>
                    <Text style={[styles.subtitle, { color: colors.textSecondary }]} numberOfLines={1}>
                        {subtitle}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textContainer: {
        flex: 1,
    },
    caption: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.5,
        marginBottom: 2,
        textTransform: 'uppercase',
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginBottom: 2,
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 13,
        fontWeight: '500',
        maxWidth: '95%',
    },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useLocationStore } from '../../store/useLocationStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useAddressStore } from '../../store/useAddressStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { showToast } from '../../components/Toast';

export const LocationSearchScreen = ({ navigation }) => {
    const { isDark } = useThemeStore();
    const { searchAddress, getPlaceDetails, getCurrentLocation } = useLocationStore();
    const { isAuthenticated } = useAuthStore();
    const { setGuestAddress } = useAddressStore();
    const colors = isDark ? darkColors : lightColors;

    const [searchQuery, setSearchQuery] = useState('');
    const [searching, setSearching] = useState(false);
    const [detectingLocation, setDetectingLocation] = useState(false);
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        const searchPlaces = async () => {
            if (searchQuery.length > 2) {
                setSearching(true);
                const results = await searchAddress(searchQuery);
                setSuggestions(results);
                setSearching(false);
            } else {
                setSuggestions([]);
            }
        };

        const debounceTimer = setTimeout(searchPlaces, 300);
        return () => clearTimeout(debounceTimer);
    }, [searchQuery]);

    const handleSelectLocation = async (place) => {
        setSearching(true);
        try {
            // Get coordinates from Place ID
            const placeDetails = await getPlaceDetails(place.placeId);

            if (placeDetails) {
                if (!isAuthenticated) {
                    setGuestAddress({
                        address: place.description,
                        coordinates: {
                            latitude: placeDetails.latitude,
                            longitude: placeDetails.longitude,
                        },
                    });
                    showToast('Location updated', 'success');
                    navigation.navigate('Home');
                } else {
                    navigation.navigate('AddEditAddress', {
                        location: {
                            address: place.description,
                            latitude: placeDetails.latitude,
                            longitude: placeDetails.longitude,
                        },
                        autoFill: true,
                    });
                }
            } else {
                showToast('Could not get location details', 'error');
            }
        } catch (error) {
            showToast('Error selecting location', 'error');
        } finally {
            setSearching(false);
        }
    };

    const handleUseCurrentLocation = async () => {
        setDetectingLocation(true);
        try {
            const location = await getCurrentLocation();
            if (location) {
                if (!isAuthenticated) {
                    setGuestAddress({
                        address: location.address,
                        coordinates: {
                            latitude: location.latitude,
                            longitude: location.longitude,
                        },
                    });
                    showToast('Location updated', 'success');
                    navigation.navigate('Home');
                } else {
                    showToast('Location detected!', 'success');
                    navigation.navigate('AddEditAddress', {
                        location,
                        autoFill: true,
                    });
                }
            } else {
                showToast('Could not detect location', 'error');
            }
        } catch (error) {
            showToast('Location access denied', 'error');
        } finally {
            setDetectingLocation(false);
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
            <AppHeader title="Search Location" onBack={() => navigation.goBack()} />

            <View style={styles.content}>
                {/* Search Bar */}
                <View style={[styles.searchContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Ionicons name="search" size={20} color={colors.textSecondary} />
                    <TextInput
                        style={[styles.searchInput, { color: colors.textPrimary }]}
                        placeholder="Search for area, street name..."
                        placeholderTextColor={colors.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoFocus
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Current Location Button */}
                <TouchableOpacity
                    onPress={handleUseCurrentLocation}
                    style={[styles.currentLocationButton, { backgroundColor: colors.surface }]}
                    disabled={detectingLocation}
                >
                    <View style={[styles.currentLocationIcon, { backgroundColor: colors.primary + '15' }]}>
                        {detectingLocation ? (
                            <ActivityIndicator size="small" color={colors.primary} />
                        ) : (
                            <Ionicons name="navigate" size={20} color={colors.primary} />
                        )}
                    </View>
                    <View style={styles.currentLocationText}>
                        <Text style={[styles.currentLocationTitle, { color: colors.primary }]}>
                            {detectingLocation ? 'Detecting...' : 'Use Current Location'}
                        </Text>
                        <Text style={[styles.currentLocationSubtitle, { color: colors.textSecondary }]}>
                            Using GPS
                        </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </TouchableOpacity>

                {/* Suggestions */}
                <ScrollView showsVerticalScrollIndicator={false}>
                    {searching && (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="small" color={colors.primary} />
                            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
                                Searching...
                            </Text>
                        </View>
                    )}

                    {!searching && suggestions.length > 0 && (
                        <View style={styles.suggestionsContainer}>
                            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                                SEARCH RESULTS
                            </Text>
                            {suggestions.map((suggestion) => (
                                <TouchableOpacity
                                    key={suggestion.placeId}
                                    onPress={() => handleSelectLocation(suggestion)}
                                    style={[styles.suggestionItem, { backgroundColor: colors.surface }]}
                                >
                                    <View style={[styles.suggestionIcon, { backgroundColor: colors.surfaceSecondary }]}>
                                        <Ionicons name="location-outline" size={20} color={colors.textSecondary} />
                                    </View>
                                    <View style={styles.suggestionText}>
                                        <Text style={[styles.suggestionName, { color: colors.textPrimary }]}>
                                            {suggestion.mainText}
                                        </Text>
                                        <Text style={[styles.suggestionAddress, { color: colors.textSecondary }]}>
                                            {suggestion.secondaryText}
                                        </Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {!searching && searchQuery.length > 2 && suggestions.length === 0 && (
                        <View style={styles.emptyContainer}>
                            <Ionicons name="search-outline" size={48} color={colors.textSecondary} />
                            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                                No results found
                            </Text>
                        </View>
                    )}
                </ScrollView>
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
        padding: spacing.md,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        marginBottom: spacing.lg,
        gap: spacing.sm,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    currentLocationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.xl,
        gap: spacing.md,
    },
    currentLocationIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    currentLocationText: {
        flex: 1,
    },
    currentLocationTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    currentLocationSubtitle: {
        fontSize: 13,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl,
        gap: spacing.md,
    },
    loadingText: {
        fontSize: 15,
    },
    suggestionsContainer: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
        marginBottom: spacing.md,
    },
    suggestionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        marginBottom: spacing.sm,
        gap: spacing.md,
    },
    suggestionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    suggestionText: {
        flex: 1,
    },
    suggestionName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    suggestionAddress: {
        fontSize: 14,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl * 2,
    },
    emptyText: {
        fontSize: 16,
        marginTop: spacing.md,
    },
});

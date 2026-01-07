import { create } from 'zustand';
import { Platform } from 'react-native';
import * as Location from 'expo-location';

export const useLocationStore = create((set, get) => ({
    currentLocation: null, // { latitude, longitude, address }
    loading: false,
    error: null,
    permissionStatus: null,

    // Request location permission
    requestPermission: async () => {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            set({ permissionStatus: status });
            return status === 'granted';
        } catch (error) {
            console.error('Permission error:', error);
            set({ error: error.message, permissionStatus: 'denied' });
            return false;
        }
    },

    // Get current GPS location
    getCurrentLocation: async () => {
        set({ loading: true, error: null });
        try {
            // Check permission first
            const { status } = await Location.getForegroundPermissionsAsync();

            if (status !== 'granted') {
                const granted = await get().requestPermission();
                if (!granted) {
                    if (Platform.OS === 'web') {
                        console.log('Web permission denied/unavailable. Using fallback mock location.');
                        set({
                            currentLocation: {
                                latitude: 19.0760,
                                longitude: 72.8777,
                                address: 'Mumbai, Maharashtra (Mock)',
                                timestamp: new Date().toISOString()
                            },
                            loading: false
                        });
                        return {
                            latitude: 19.0760,
                            longitude: 72.8777,
                            coords: { latitude: 19.0760, longitude: 72.8777 },
                            address: 'Mumbai, Maharashtra (Mock)'
                        };
                    }
                    throw new Error('Location permission denied');
                }
            }

            // Get current position with better accuracy for Web
            const location = await Location.getCurrentPositionAsync(
                Platform.OS === 'web'
                    ? { accuracy: Location.Accuracy.Highest, maximumAge: 0, timeout: 20000 }
                    : { accuracy: Location.Accuracy.Highest }
            );

            const { latitude, longitude } = location.coords;

            // Reverse geocode to get address
            const address = await get().reverseGeocode(latitude, longitude);

            const currentLocation = {
                latitude,
                longitude,
                address: address || 'Unknown location',
                timestamp: new Date().toISOString(),
            };

            set({ currentLocation, loading: false });
            return currentLocation;
        } catch (error) {
            console.error('Location error:', error);
            if (Platform.OS === 'web') {
                console.log('Web location error. Using fallback mock location.');
                const mockLoc = {
                    latitude: 19.0760,
                    longitude: 72.8777,
                    address: 'Mumbai, Maharashtra (Mock)',
                    timestamp: new Date().toISOString()
                };
                set({ currentLocation: mockLoc, loading: false });
                return {
                    latitude: 19.0760,
                    longitude: 72.8777,
                    coords: { latitude: 19.0760, longitude: 72.8777 },
                    address: 'Mumbai, Maharashtra (Mock)'
                };
            }
            set({ error: error.message, loading: false });
            return null;
        }
    },

    // Reverse geocode coordinates to address
    reverseGeocode: async (latitude, longitude) => {
        try {
            // Priority 1: Google Geocoding API (Most Accurate - Production Grade)
            const GOOGLE_API_KEY = 'AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg';

            try {
                const googleResponse = await fetch(
                    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_API_KEY}&language=en`
                );
                const googleData = await googleResponse.json();

                if (googleData.status === 'OK' && googleData.results && googleData.results.length > 0) {
                    const result = googleData.results[0];

                    // Extract detailed address components (Blinkit-style)
                    const addressComponents = result.address_components;
                    const formattedParts = {
                        street: '',
                        locality: '',
                        city: '',
                        state: '',
                        postalCode: ''
                    };

                    addressComponents.forEach(component => {
                        const types = component.types;
                        if (types.includes('route') || types.includes('street_address')) {
                            formattedParts.street = component.long_name;
                        } else if (types.includes('sublocality') || types.includes('sublocality_level_1')) {
                            formattedParts.locality = component.long_name;
                        } else if (types.includes('locality')) {
                            formattedParts.city = component.long_name;
                        } else if (types.includes('administrative_area_level_1')) {
                            formattedParts.state = component.short_name;
                        } else if (types.includes('postal_code')) {
                            formattedParts.postalCode = component.long_name;
                        }
                    });

                    // Build Blinkit-style address (Area, City, State)
                    const parts = [
                        formattedParts.locality || formattedParts.street,
                        formattedParts.city,
                        formattedParts.state
                    ].filter(Boolean);

                    if (parts.length > 0) {
                        return parts.join(', ');
                    }

                    // Fallback to formatted_address if component parsing fails
                    return result.formatted_address;
                }
            } catch (googleError) {
                console.log('Google Geocoding failed, trying fallback:', googleError.message);
            }

            // Priority 2: Native Expo Geocoder (Mobile)
            if (Platform.OS !== 'web') {
                const result = await Location.reverseGeocodeAsync({
                    latitude,
                    longitude,
                });

                if (result && result.length > 0) {
                    const place = result[0];
                    const addressParts = [
                        place.name,
                        place.street,
                        place.district,
                        place.city,
                        place.region,
                        place.postalCode,
                    ].filter(Boolean);

                    if (addressParts.length > 0) {
                        return addressParts.join(', ');
                    }
                }
            }

            // Priority 3: OpenStreetMap Fallback
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
                {
                    headers: {
                        'User-Agent': 'QuickWear/1.0',
                    },
                }
            );
            const data = await response.json();

            if (data && data.display_name) {
                const parts = data.display_name.split(', ');
                return parts.slice(0, 4).join(', ');
            }

            return `Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
        } catch (error) {
            console.log('Reverse geocode warning:', error.message);
            return `Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
        }
    },

    // Geocode address to coordinates
    geocodeAddress: async (address) => {
        try {
            const result = await Location.geocodeAsync(address);
            if (result && result.length > 0) {
                return {
                    latitude: result[0].latitude,
                    longitude: result[0].longitude,
                };
            }
            return null;
        } catch (error) {
            console.error('Geocode error:', error);
            return null;
        }
    },

    // Search address using Google Places Autocomplete (Production-grade)
    searchAddress: async (query) => {
        if (!query || query.length < 3) return [];

        try {
            const GOOGLE_API_KEY = 'AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg';
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(query)}&key=${GOOGLE_API_KEY}&components=country:in&language=en`
            );
            const data = await response.json();

            if (data.status === 'OK' && data.predictions) {
                return data.predictions.map(prediction => ({
                    description: prediction.description,
                    placeId: prediction.place_id,
                    mainText: prediction.structured_formatting.main_text,
                    secondaryText: prediction.structured_formatting.secondary_text,
                }));
            }
            return [];
        } catch (error) {
            console.error('Address search error:', error);
            return [];
        }
    },

    // Get coordinates from Place ID
    getPlaceDetails: async (placeId) => {
        try {
            const GOOGLE_API_KEY = 'AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg';
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_API_KEY}&fields=geometry,formatted_address`
            );
            const data = await response.json();

            if (data.status === 'OK' && data.result) {
                const location = data.result.geometry.location;
                return {
                    latitude: location.lat,
                    longitude: location.lng,
                    address: data.result.formatted_address,
                };
            }
            return null;
        } catch (error) {
            console.error('Place details error:', error);
            return null;
        }
    },

    // Set location manually (from search)
    setLocation: (location) => {
        set({ currentLocation: location });
    },

    // Clear error
    clearError: () => set({ error: null }),
}));

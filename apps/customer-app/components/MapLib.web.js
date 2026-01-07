import React, { useImperativeHandle, useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GoogleMap, useJsApiLoader, OverlayView, Circle as GoogleCircle } from '@react-google-maps/api';

export const PROVIDER_GOOGLE = 'google';
export const PROVIDER_DEFAULT = 'default';
export const Marker = () => null; // Export dummy for consumers

// Google Maps API Key
const GOOGLE_MAPS_API_KEY = 'AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg';

// Define libraries outside component to prevent reloads (Performance Fix)
const GOOGLE_MAPS_LIBRARIES = ['places'];

const mapContainerStyle = {
    width: '100%',
    height: '100%',
};

const defaultCenter = {
    lat: 19.0760,
    lng: 72.8777,
};

const mapOptions = {
    disableDefaultUI: true,
    zoomControl: true,
    gestureHandling: 'greedy',
    styles: [
        {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }],
        },
    ],
};

const MapView = React.forwardRef((props, ref) => {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_MAPS_API_KEY,
        libraries: GOOGLE_MAPS_LIBRARIES,
    });

    const [map, setMap] = useState(null);
    const [mapType, setMapType] = useState('roadmap');
    const [userLocation, setUserLocation] = useState(null);
    const [center, setCenter] = useState(() => {
        if (props.region) {
            return { lat: props.region.latitude, lng: props.region.longitude };
        }
        return defaultCenter;
    });

    const [isDragging, setIsDragging] = useState(false);

    // Watch user location for the "Blue Dot"
    useEffect(() => {
        if (props.showsUserLocation && navigator.geolocation) {
            const watchId = navigator.geolocation.watchPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    });
                },
                (error) => console.log('Watch Position Error:', error),
                { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 }
            );
            return () => navigator.geolocation.clearWatch(watchId);
        }
    }, [props.showsUserLocation]);

    useImperativeHandle(ref, () => ({
        animateToRegion: (region, duration) => {
            if (map) {
                map.panTo({ lat: region.latitude, lng: region.longitude });
                map.setZoom(18); // Auto-zoom in when animating
            }
        },
        getCamera: async () => ({ center: props.region }),
        fitToCoordinates: () => { },
    }));

    // Update center when props.region changes
    useEffect(() => {
        if (props.region && !isDragging) {
            setCenter({ lat: props.region.latitude, lng: props.region.longitude });
            if (map) {
                map.panTo({ lat: props.region.latitude, lng: props.region.longitude });
            }
        }
    }, [props.region, map, isDragging]);

    const onLoad = useCallback((map) => {
        setMap(map);
    }, []);

    const onUnmount = useCallback(() => {
        setMap(null);
    }, []);

    const onDragStart = useCallback(() => {
        setIsDragging(true);
        if (props.onRegionChange) {
            props.onRegionChange();
        }
    }, [props.onRegionChange]);

    const onDragEnd = useCallback(() => {
        if (map && props.onRegionChangeComplete) {
            const newCenter = map.getCenter();
            const newRegion = {
                latitude: newCenter.lat(),
                longitude: newCenter.lng(),
                latitudeDelta: 0.005,
                longitudeDelta: 0.005,
            };
            props.onRegionChangeComplete(newRegion);
        }
        setIsDragging(false);
    }, [map, props.onRegionChangeComplete]);

    const handleRecenter = () => {
        if (userLocation && map) {
            map.panTo({ lat: userLocation.lat, lng: userLocation.lng });
            map.setZoom(18);
            // Trigger region update
            if (props.onRegionChangeComplete) {
                props.onRegionChangeComplete({
                    latitude: userLocation.lat,
                    longitude: userLocation.lng,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005
                });
            }
        }
    };

    if (loadError) {
        return (
            <View style={[styles.container, props.style]}>
                <View style={styles.errorContainer}>
                    <Ionicons name="alert-circle-outline" size={48} color="#ff6b6b" />
                    <Text style={styles.errorText}>Failed to load map</Text>
                    <Text style={styles.errorHint}>Check your internet connection</Text>
                </View>
            </View>
        );
    }

    if (!isLoaded) {
        return (
            <View style={[styles.container, props.style]}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#007AFF" />
                    <Text style={styles.loadingText}>Loading map...</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, props.style]}>
            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={18}
                onLoad={onLoad}
                onUnmount={onUnmount}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                options={{
                    ...mapOptions,
                    mapTypeId: mapType,
                }}
            >
                {/* User Location Blue Dot (Custom Overlay to avoid Marker deprecation warning) */}
                {userLocation && (
                    <OverlayView
                        position={userLocation}
                        mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                    >
                        <View style={styles.blueDotContainer}>
                            <View style={styles.blueDot} />
                            <View style={styles.blueDotBorder} />
                        </View>
                    </OverlayView>
                )}
                {userLocation && (
                    <GoogleCircle
                        center={userLocation}
                        radius={userLocation.accuracy}
                        options={{
                            fillColor: '#4285F4',
                            fillOpacity: 0.2,
                            strokeColor: '#4285F4',
                            strokeOpacity: 0.4,
                            strokeWeight: 1,
                            clickable: false,
                        }}
                    />
                )}
            </GoogleMap>

            {/* Map Controls */}
            <View style={styles.controlsContainer}>
                {/* Satellite Toggle */}
                <TouchableOpacity
                    style={styles.controlButton}
                    onPress={() => setMapType(prev => prev === 'roadmap' ? 'hybrid' : 'roadmap')}
                >
                    <Ionicons name={mapType === 'roadmap' ? 'image' : 'map'} size={20} color="#333" />
                </TouchableOpacity>

                {/* Re-center Button */}
                {props.showsUserLocation && (
                    <TouchableOpacity
                        style={[styles.controlButton, { marginTop: 8 }]}
                        onPress={handleRecenter}
                    >
                        <Ionicons name="navigate" size={20} color="#007AFF" />
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
});

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f5f5f5',
        overflow: 'hidden',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 14,
        color: '#666',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    errorText: {
        marginTop: 16,
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    errorHint: {
        marginTop: 8,
        fontSize: 12,
        color: '#999',
    },
    controlsContainer: {
        position: 'absolute',
        bottom: 24,
        right: 16,
        zIndex: 10,
    },
    controlButton: {
        width: 44,
        height: 44,
        backgroundColor: 'white',
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        // Use boxShadow for Web to avoid warnings and ensure consistent look
        boxShadow: '0px 2px 4px rgba(0,0,0,0.15)',
        elevation: 4,
        cursor: 'pointer', // Add pointer cursor for better web UX
    },
    blueDotContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 24,
        height: 24,
    },
    blueDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#4285F4',
        zIndex: 2,
    },
    blueDotBorder: {
        position: 'absolute',
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: 'white',
        zIndex: 1,
    },
});

export default MapView;

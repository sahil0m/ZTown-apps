import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';

export const MobileAppContainer = ({ children }) => {
    // Only apply mobile frame on web, not on actual mobile devices
    if (Platform.OS !== 'web') {
        return children;
    }

    return (
        <View style={styles.webContainer}>
            <View style={styles.mobileFrame}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    webContainer: {
        flex: 1,
        backgroundColor: '#1a1a1a', // Dark background around the phone
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
    },
    mobileFrame: {
        width: 390, // iPhone 14 Pro width
        height: '100vh',
        maxHeight: 844, // iPhone 14 Pro height
        backgroundColor: '#ffffff',
        boxShadow: '0 0 50px rgba(0,0,0,0.5)',
        borderRadius: 40,
        overflow: 'hidden',
        position: 'relative',
    },
});

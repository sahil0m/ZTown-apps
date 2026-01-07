import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withSequence,
    Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const { width } = Dimensions.get('window');

/**
 * Premium Loading Component
 * Luxury loading animation with gold gradients
 */
export const PremiumLoader = ({ size = 'medium', style }) => {
    const rotation = useSharedValue(0);
    const scale = useSharedValue(1);
    const opacity = useSharedValue(0.8);

    const sizes = {
        small: 32,
        medium: 48,
        large: 64,
    };

    const loaderSize = sizes[size] || sizes.medium;

    useEffect(() => {
        // Rotation animation
        rotation.value = withRepeat(
            withTiming(360, {
                duration: 2000,
                easing: Easing.linear,
            }),
            -1
        );

        // Pulse animation
        scale.value = withRepeat(
            withSequence(
                withTiming(1.1, { duration: 1000 }),
                withTiming(1, { duration: 1000 })
            ),
            -1
        );

        // Opacity animation
        opacity.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 800 }),
                withTiming(0.6, { duration: 800 })
            ),
            -1
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { rotate: `${rotation.value}deg` },
            { scale: scale.value },
        ],
        opacity: opacity.value,
    }));

    return (
        <View style={[styles.container, style]}>
            <Animated.View style={[styles.loader, { width: loaderSize, height: loaderSize }, animatedStyle]}>
                <LinearGradient
                    colors={[darkColors.secondary, darkColors.accent, darkColors.tertiary]}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <View style={styles.innerCircle} />
                </LinearGradient>
            </Animated.View>
        </View>
    );
};

/**
 * Premium Skeleton Loader
 * Shimmer effect for content loading
 */
export const PremiumSkeleton = ({ width: skeletonWidth = '100%', height = 20, style }) => {
    const shimmer = useSharedValue(0);

    useEffect(() => {
        shimmer.value = withRepeat(
            withTiming(1, {
                duration: 1500,
                easing: Easing.ease,
            }),
            -1
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: 0.3 + (shimmer.value * 0.4),
    }));

    return (
        <Animated.View
            style={[
                styles.skeleton,
                {
                    width: skeletonWidth,
                    height,
                    backgroundColor: darkColors.surface,
                },
                animatedStyle,
                style,
            ]}
        />
    );
};

/**
 * Premium Page Loader
 * Full-screen loading with luxury branding
 */
export const PremiumPageLoader = ({ visible = true }) => {
    if (!visible) return null;

    return (
        <View style={styles.pageLoader}>
            <LinearGradient
                colors={[darkColors.background, darkColors.backgroundSecondary]}
                style={styles.pageGradient}
            >
                <PremiumLoader size="large" />
                <View style={styles.brandContainer}>
                    <View style={styles.brandDot} />
                    <View style={styles.brandDot} />
                    <View style={styles.brandDot} />
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    loader: {
        borderRadius: borderRadius.full,
        overflow: 'hidden',
    },
    gradient: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    innerCircle: {
        width: '60%',
        height: '60%',
        borderRadius: borderRadius.full,
        backgroundColor: darkColors.background,
    },
    skeleton: {
        borderRadius: borderRadius.sm,
    },
    pageLoader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
    },
    pageGradient: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    brandContainer: {
        flexDirection: 'row',
        marginTop: spacing.xl,
        gap: spacing.sm,
    },
    brandDot: {
        width: 8,
        height: 8,
        borderRadius: borderRadius.full,
        backgroundColor: darkColors.secondary,
    },
});
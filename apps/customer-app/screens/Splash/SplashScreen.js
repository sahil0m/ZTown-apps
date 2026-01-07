import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Easing, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../store/useAuthStore';
import { darkColors } from '../../theme';
import { spacing } from '../../theme/spacing';

export const SplashScreen = ({ navigation }) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.3)).current;
  const taglineAnim = React.useRef(new Animated.Value(0)).current;
  const glowAnim = React.useRef(new Animated.Value(0)).current;
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const useNativeDriver = Platform.OS !== 'web';

    // Logo entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: useNativeDriver,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 50,
        useNativeDriver: useNativeDriver,
      }),
    ]).start();

    // Glow pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: useNativeDriver,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: useNativeDriver,
        }),
      ])
    ).start();

    // Tagline animation with delay
    Animated.timing(taglineAnim, {
      toValue: 1,
      duration: 800,
      delay: 600,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      useNativeDriver: useNativeDriver,
    }).start();

    // Navigate after 2.8 seconds
    const timer = setTimeout(() => {
      navigation.replace('Main');
    }, 2800);

    return () => clearTimeout(timer);
  }, [navigation, isAuthenticated]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <LinearGradient
        colors={['#0A0A0A', '#1A1A1A', '#0A0A0A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      
      {/* Animated background glow */}
      <Animated.View
        style={[
          styles.backgroundGlow,
          {
            opacity: glowOpacity,
          },
        ]}
      >
        <LinearGradient
          colors={['transparent', darkColors.primary + '20', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      
      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Premium Logo Circle with Glow */}
        <Animated.View
          style={[
            styles.logoGlow,
            {
              opacity: glowOpacity,
            },
          ]}
        />
        <View style={styles.logoCircle}>
          <LinearGradient
            colors={['#FFFFFF', '#F8F8F8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}
          >
            <Text style={styles.logoText}>QW</Text>
          </LinearGradient>
        </View>
        
        {/* App Name with Premium Styling */}
        <Text style={styles.appName}>QuickWear</Text>
        
        {/* Tagline with Fade In */}
        <Animated.View 
          style={[
            styles.taglineContainer,
            { 
              opacity: taglineAnim,
              transform: [{
                translateY: taglineAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              }],
            }
          ]}
        >
          <View style={styles.taglineBadge}>
            <Text style={styles.tagline}>Fashion in Minutes ⚡</Text>
          </View>
        </Animated.View>
      </Animated.View>
      
      {/* Premium Bottom Accent */}
      <View style={styles.bottomAccent}>
        <View style={styles.accentLine} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A0A0A',
  },
  backgroundGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  logoGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: darkColors.primary,
    ...Platform.select({
      web: {
        filter: 'blur(60px)',
      },
      default: {},
    }),
  },
  logoCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: 'hidden',
    marginBottom: 32,
    ...Platform.select({
      web: {
        boxShadow: '0px 20px 60px rgba(255, 255, 255, 0.15), 0px 0px 40px rgba(255, 255, 255, 0.1)',
      },
      default: {
        shadowColor: '#FFFFFF',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.3,
        shadowRadius: 30,
        elevation: 20,
      },
    }),
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 56,
    fontWeight: '900',
    color: '#0A0A0A',
    letterSpacing: 3,
    ...Platform.select({
      web: {
        textShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
      },
      default: {},
    }),
  },
  appName: {
    fontSize: 42,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: spacing.xl,
    ...Platform.select({
      web: {
        textShadow: '0px 4px 20px rgba(255, 255, 255, 0.3)',
      },
      default: {},
    }),
  },
  taglineContainer: {
    marginTop: spacing.sm,
  },
  taglineBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(10px)',
        boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.3)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
      },
    }),
  },
  tagline: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  bottomAccent: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  accentLine: {
    width: 60,
    height: 4,
    borderRadius: 2,
    backgroundColor: darkColors.primary,
    opacity: 0.6,
  },
});


import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { RecaptchaVerifier } from 'firebase/auth'; // Import RecaptchaVerifier
import { auth } from '../../config/firebase'; // Import auth instance
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore'; // Import auth store
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { showToast } from '../../components/Toast';

export const LoginScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { loginWithPhone, loading: authLoading, error: authError, clearError } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [phone, setPhone] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const [error, setError] = useState('');

  // Setup Recaptcha for Web
  useEffect(() => {
    if (Platform.OS === 'web') {
      try {
        if (!document.getElementById('recaptcha-container')) {
          const div = document.createElement('div');
          div.id = 'recaptcha-container';
          document.body.appendChild(div);
        }

        if (!window.recaptchaVerifier) {
          window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            'size': 'invisible',
            'callback': (response) => {
              // reCAPTCHA solved - will allow signInWithPhoneNumber.
            }
          });
        }
      } catch (err) {
        console.error("Recaptcha Setup Error:", err);
      }
    }
  }, []);

  // Sync auth error to local state
  useEffect(() => {
    if (authError) {
      showToast(authError, 'error');
      clearError();
    }
  }, [authError]);

  const validatePhone = (phoneNumber) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phoneNumber);
  };

  const handleGetOTP = async () => {
    setError('');

    if (!phone.trim()) {
      setError('Please enter your phone number');
      return;
    }

    if (!validatePhone(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLocalLoading(true);

    try {
      const phoneNumber = `+91${phone}`;
      let appVerifier = null;

      if (Platform.OS === 'web') {
        appVerifier = window.recaptchaVerifier;
      }

      await loginWithPhone(phoneNumber, appVerifier);

      showToast('OTP sent successfully!', 'success');
      navigation.navigate('OTP', { phone: phoneNumber });
    } catch (err) {
      console.error("Login Error:", err);
      // Toast is handled by useEffect on authError usually, but specifically here too
      showToast(err.message || 'Failed to send OTP', 'error');
    } finally {
      setLocalLoading(false);
    }
  };

  const isLoading = localLoading || authLoading;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <AppHeader
            title=""
            showBack={false}
            backgroundColor="transparent"
            borderBottom={false}
          />

          <Animated.View entering={FadeInDown.duration(600).delay(100)} style={styles.header}>
            <View style={[styles.logoContainer, { backgroundColor: colors.primary + '15' }]}>
              <Ionicons name="storefront" size={48} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Welcome back 👋</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Login to continue
            </Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.form}>
            <View style={styles.phoneInputContainer}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[styles.countryCode, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Text style={[styles.countryCodeText, { color: colors.textPrimary }]}>+91</Text>
                <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
              </TouchableOpacity>

              <View style={styles.phoneInputWrapper}>
                <InputField
                  placeholder="Enter your phone number"
                  value={phone}
                  onChangeText={(text) => {
                    setPhone(text.replace(/\D/g, '').slice(0, 10));
                    setError('');
                  }}
                  keyboardType="phone-pad"
                  error={error}
                  leftIcon={<Ionicons name="call-outline" size={20} color={colors.textSecondary} />}
                  maxLength={10}
                  autoFocus
                />
              </View>
            </View>

            <PrimaryButton
              title="Get OTP"
              onPress={handleGetOTP}
              loading={isLoading}
              disabled={phone.length < 10 || isLoading}
              style={styles.otpButton}
            />

            <Animated.View entering={FadeIn.duration(400).delay(400)} style={styles.footer}>
              <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                New user?{' '}
                <Text
                  style={[styles.linkText, { color: colors.primary }]}
                  onPress={() => {
                    // Navigate to signup or show alert
                    showToast('Sign up coming soon!', 'info');
                  }}
                >
                  Create account
                </Text>
              </Text>

              <View style={styles.termsContainer}>
                <Text style={[styles.termsText, { color: colors.textMuted }]}>
                  By continuing, you agree to our{' '}
                  <Text style={[styles.linkText, { color: colors.primary }]}>Terms</Text>
                  {' '}and{' '}
                  <Text style={[styles.linkText, { color: colors.primary }]}>Privacy Policy</Text>
                </Text>
              </View>
            </Animated.View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.xxxl,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.sm,
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 0.1,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    height: 56,
    gap: spacing.xs,
    minWidth: 80,
  },
  countryCodeText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  phoneInputWrapper: {
    flex: 1,
  },
  otpButton: {
    marginTop: spacing.md,
  },
  footer: {
    marginTop: spacing.xxl,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.1,
    marginBottom: spacing.lg,
  },
  linkText: {
    fontWeight: '600',
  },
  termsContainer: {
    paddingHorizontal: spacing.lg,
  },
  termsText: {
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 18,
    letterSpacing: 0.1,
  },
});

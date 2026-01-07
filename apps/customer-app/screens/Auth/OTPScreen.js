import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { OTPInput } from '../../components/OTPInput';
import { showToast } from '../../components/Toast';

export const OTPScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { verifyOtp, checkUserExists, loginWithPhone, loading: authLoading, error: authError, clearError } = useAuthStore();

  // ... (previous state)

  const handleOTPComplete = async (otpValue) => {
    setOtp(otpValue);

    if (otpValue.length !== 6) {
      return;
    }

    setLocalLoading(true);

    try {
      const user = await verifyOtp(otpValue);
      showToast('OTP verified successfully!', 'success');

      const exists = await checkUserExists(user.uid);

      if (exists) {
        navigation.replace('Main');
      } else {
        navigation.replace('ProfileSetup', { phone: user.phoneNumber });
      }

    } catch (err) {
      console.error("OTP Error:", err);
      showToast(err.message || 'Invalid OTP', 'error');
      setOtp('');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    setLocalLoading(true);
    try {
      let appVerifier = null;
      if (Platform.OS === 'web') {
        appVerifier = window.recaptchaVerifier;
      }

      await loginWithPhone(phone, appVerifier);

      setResendTimer(30);
      setCanResend(false);
      setOtp('');
      setResetOTP((prev) => prev + 1);
      showToast('OTP resent successfully!', 'success');
    } catch (err) {
      console.error("Resend OTP Error:", err);
      showToast(err.message || 'Failed to resend OTP', 'error');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleChangeNumber = () => {
    navigation.goBack();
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
            onBack={() => navigation.goBack()}
            backgroundColor="transparent"
            borderBottom={false}
          />

          <Animated.View entering={FadeInDown.duration(600).delay(100)} style={styles.header}>
            <View style={[styles.iconContainer, { backgroundColor: colors.primary + '15' }]}>
              <Ionicons name="lock-closed" size={32} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Enter OTP</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              We've sent a 6-digit code to{'\n'}
              <Text style={{ fontWeight: '600' }}>{phone}</Text>
            </Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.form}>
            <OTPInput
              length={6}
              onComplete={handleOTPComplete}
              autoFocus={true}
              resetTrigger={resetOTP}
            />

            <View style={styles.actionsContainer}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleResendOTP}
                disabled={!canResend || isLoading}
                style={[styles.resendButton, { opacity: (canResend && !isLoading) ? 1 : 0.5 }]}
              >
                <Text style={[styles.resendText, { color: colors.primary }]}>
                  {canResend ? 'Resend OTP' : `Resend OTP in ${resendTimer}s`}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleChangeNumber}
                style={styles.changeNumberButton}
              >
                <Ionicons name="pencil" size={16} color={colors.textSecondary} />
                <Text style={[styles.changeNumberText, { color: colors.textSecondary }]}>
                  Change number
                </Text>
              </TouchableOpacity>
            </View>

            {otp.length === 6 && (
              <Animated.View entering={FadeIn.duration(300)} style={styles.verifyButton}>
                <PrimaryButton
                  title="Verify OTP"
                  onPress={() => handleOTPComplete(otp)}
                  loading={isLoading}
                  disabled={isLoading}
                />
              </Animated.View>
            )}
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
  iconContainer: {
    width: 80,
    height: 80,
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
    lineHeight: 24,
  },
  form: {
    width: '100%',
  },
  actionsContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  resendButton: {
    paddingVertical: spacing.sm,
  },
  resendText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  changeNumberButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  changeNumberText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  verifyButton: {
    marginTop: spacing.xl,
  },
});


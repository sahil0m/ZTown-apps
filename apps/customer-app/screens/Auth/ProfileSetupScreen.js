import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { showToast } from '../../components/Toast';

export const ProfileSetupScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { user, createUserProfile } = useAuthStore();
  // ...

  const handleContinue = async () => {
    setNameError('');
    setEmailError('');

    if (!name.trim()) {
      setNameError('Please enter your name');
      return;
    }

    if (name.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
      return;
    }

    if (email && !validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      await createUserProfile(user.uid, {
        name: name.trim(),
        email: email.trim() || undefined,
        phoneNumber: phone,
      });

      showToast('Profile created successfully!', 'success');
      navigation.replace('Main');
    } catch (err) {
      console.error("Profile Setup Error:", err);
      showToast(err.message || 'Failed to create profile', 'error');
    } finally {
      setLoading(false);
    }
  };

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
              <Ionicons name="person-add" size={32} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Welcome! 🎉</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Let's set up your profile
            </Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.duration(600).delay(200)} style={styles.form}>
            <InputField
              label="Full Name"
              placeholder="Enter your full name"
              value={name}
              onChangeText={(text) => {
                setName(text);
                setNameError('');
              }}
              error={nameError}
              leftIcon={<Ionicons name="person-outline" size={20} color={colors.textSecondary} />}
              autoFocus
            />

            <InputField
              label="Email (Optional)"
              placeholder="Enter your email"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setEmailError('');
              }}
              error={emailError}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon={<Ionicons name="mail-outline" size={20} color={colors.textSecondary} />}
              style={styles.emailInput}
            />

            <Animated.View entering={FadeIn.duration(400).delay(400)} style={styles.infoContainer}>
              <Ionicons name="information-circle-outline" size={18} color={colors.textSecondary} />
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                You can update this information later in your profile settings
              </Text>
            </Animated.View>

            <PrimaryButton
              title="Continue"
              onPress={handleContinue}
              loading={loading}
              disabled={!name.trim() || loading}
              style={styles.continueButton}
            />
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
  },
  form: {
    width: '100%',
  },
  emailInput: {
    marginTop: spacing.lg,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    backgroundColor: 'rgba(0, 200, 83, 0.05)',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  continueButton: {
    marginTop: spacing.md,
  },
});


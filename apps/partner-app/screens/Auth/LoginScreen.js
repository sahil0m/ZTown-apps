import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, TextInput, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { shopInfo } from '../../data/mockData';
import { lightColors, darkColors, brandColors } from '../../theme';

export const LoginScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { setShopkeeper } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleLogin = () => {
    const shopkeeper = {
      id: 'shopkeeper-001',
      name: 'Rajesh Kumar',
      phone: phone,
      email: 'rajesh@ztown.com',
    };

    setShopkeeper(shopkeeper, shopInfo);
    navigation.replace('Main');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoWrapper}>
              <Image
                source={require('../../assets/images/logo.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.brandName, { color: colors.text }]}>zTown</Text>
            <Text style={[styles.brandTagline, { color: colors.textSecondary }]}>Partner Portal</Text>
          </View>

          {/* Welcome Section */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Welcome Back!</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Sign in to manage your shop
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.form}>
            <View
              style={[
                styles.inputContainer,
                { 
                  backgroundColor: colors.surface,
                  borderColor: phoneFocused ? colors.primary : colors.border,
                  borderWidth: phoneFocused ? 2 : 1,
                },
              ]}
            >
              <Ionicons name="call" size={20} color={phoneFocused ? colors.primary : colors.textSecondary} style={styles.inputIcon} />
              <View style={styles.inputWrapper}>
                <Text style={[styles.prefix, { color: colors.textSecondary }]}>+91</Text>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Enter phone number"
                  placeholderTextColor={colors.placeholder}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  maxLength={10}
                  onFocus={() => setPhoneFocused(true)}
                  onBlur={() => setPhoneFocused(false)}
                />
              </View>
            </View>

            <View
              style={[
                styles.inputContainer,
                { 
                  backgroundColor: colors.surface,
                  borderColor: passwordFocused ? colors.primary : colors.border,
                  borderWidth: passwordFocused ? 2 : 1,
                },
              ]}
            >
              <Ionicons name="lock-closed" size={20} color={passwordFocused ? colors.primary : colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { color: colors.text }]}
                placeholder="Enter password"
                placeholderTextColor={colors.placeholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={20}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity 
              style={styles.forgotPassword}
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              <Text style={[styles.forgotPasswordText, { color: colors.primary }]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handleLogin}
              disabled={!phone || !password}
            >
              <LinearGradient
                colors={[brandColors.gradientStart, brandColors.primary, brandColors.gradientEnd]}
                style={[styles.loginButton, (!phone || !password) && styles.loginButtonDisabled]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.loginButtonText}>Sign In</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={styles.buttonIcon} />
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.textSecondary }]}>OR</Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

            <TouchableOpacity
              style={[styles.otpButton, { borderColor: colors.primary, backgroundColor: colors.surface }]}
              onPress={() => navigation.navigate('OTPLogin', { phone: phone })}
            >
              <Ionicons name="chatbubble-ellipses" size={20} color={colors.primary} />
              <Text style={[styles.otpButtonText, { color: colors.primary }]}>
                Login with OTP
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              New partner?{' '}
              <Text style={[styles.footerLink, { color: colors.primary }]}>
                Contact Support
              </Text>
            </Text>
          </View>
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
    padding: 24,
  },
  logoSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 32,
  },
  logoWrapper: {
    width: 100,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 8px 24px rgba(0,0,0,0.12)',
    } : {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 12,
    }),
  },
  logo: {
    width: 70,
    height: 70,
  },
  zLetter: {
    width: 50,
    height: 60,
    justifyContent: 'space-between',
  },
  zTop: {
    width: '100%',
    height: 12,
    backgroundColor: '#F5F5DC',
    borderRadius: 3,
  },
  zDiagonal: {
    width: '100%',
    height: 12,
    backgroundColor: '#F5F5DC',
    transform: [{ rotate: '-25deg' }],
    borderRadius: 3,
  },
  zBottom: {
    width: '100%',
    height: 12,
    backgroundColor: '#F5F5DC',
    borderRadius: 3,
  },
  brandName: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 1,
  },
  brandTagline: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  form: {
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefix: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
  },
  eyeIcon: {
    padding: 8,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    flexDirection: 'row',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 4px 8px rgba(180,212,85,0.3)',
    } : {
      shadowColor: '#B4D455',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    }),
  },
  loginButtonDisabled: {
    opacity: 0.5,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 8,
  },
  buttonIcon: {
    marginLeft: 4,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: '600',
  },
  otpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
  },
  otpButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    fontWeight: '700',
  },
});
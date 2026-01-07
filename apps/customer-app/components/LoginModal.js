import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';
import { InputField } from './InputField';
import { PrimaryButton } from './PrimaryButton';
import { OTPInput } from './OTPInput';
import { showToast } from './Toast';

export const LoginModal = ({ visible, onClose, onSuccess, mode = 'login' }) => {
  const { isDark } = useThemeStore();
  const { loginWithPhone, verifyOtp, checkUserExists, createUserProfile, loading: authLoading } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('phone'); // 'phone' | 'otp' | 'signup'
  const [localLoading, setLocalLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const timerRef = React.useRef(null);
  const recaptchaContainerRef = React.useRef(null);

  React.useEffect(() => {
    if (Platform.OS === 'web') {
      try {
        // Ensure the recaptcha container exists in the DOM
        if (recaptchaContainerRef.current && !recaptchaContainerRef.current.querySelector('#recaptcha-container-modal')) {
          const div = document.createElement('div');
          div.id = 'recaptcha-container-modal';
          recaptchaContainerRef.current.appendChild(div);
        }

        // We'll init verifier lazily or check if window.recaptchaVerifier exists
        // Ideally we should manage a separate verifier for modal to avoid conflicts if LoginScreen is also active
      } catch (err) {
        // ignore
      }
    }
  }, []);

  // ... (timer effect) ...
  React.useEffect(() => {
    if (step === 'otp' && resendTimer > 0) {
      timerRef.current = setTimeout(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [resendTimer, step]);

  React.useEffect(() => {
    if (!visible) {
      // Reset state when modal closes
      setStep('options');
      setPhone('');
      setOtp('');
      setName('');
      setEmail('');
      setResendTimer(30);
      setCanResend(false);
    }
  }, [visible]);

  const validatePhone = (phoneNumber) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phoneNumber);
  };

  const initRecaptcha = async () => {
    if (Platform.OS === 'web') {
      const { RecaptchaVerifier } = await import('firebase/auth');
      const { auth } = await import('../config/firebase');

      try {
        if (!window.recaptchaVerifierModal) {
          // Ensure element exists before initializing
          const container = document.getElementById('recaptcha-container-modal');
          if (!container) {
            console.error('Recaptcha container not found');
            return null;
          }

          window.recaptchaVerifierModal = new RecaptchaVerifier(auth, 'recaptcha-container-modal', {
            'size': 'invisible',
            'callback': (response) => {
              // reCAPTCHA solved
              console.log('Recaptcha solved');
            },
            'expired-callback': () => {
              // Response expired
              console.log('Recaptcha expired');
            }
          });
        }
        return window.recaptchaVerifierModal;
      } catch (error) {
        console.error('Recaptcha initialization error:', error);
        return null;
      }
    }
    return null;
  };

  const handleSendOTP = async () => {
    if (!phone.trim()) {
      showToast('Please enter your phone number', 'error');
      return;
    }

    if (!validatePhone(phone)) {
      showToast('Please enter a valid 10-digit phone number', 'error');
      return;
    }

    setLocalLoading(true);

    try {
      const appVerifier = await initRecaptcha();
      await loginWithPhone(`+91${phone}`, appVerifier);

      showToast('OTP sent successfully!', 'success');
      setStep('otp');
      setResendTimer(30);
      setCanResend(false);
    } catch (err) {
      console.error("Login Modal Error:", err);
      showToast(err.message || 'Failed to send OTP', 'error');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      showToast('Please enter the 6-digit OTP', 'error');
      return;
    }

    setLocalLoading(true);

    try {
      const user = await verifyOtp(otp);
      const exists = await checkUserExists(user.uid);

      if (exists) {
        showToast('Login successful!', 'success');
        onSuccess?.();
        onClose();
      } else {
        setStep('signup');
      }
    } catch (err) {
      console.error("Verify Error:", err);
      showToast(err.message || 'Invalid OTP', 'error');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    setResendTimer(30);
    setCanResend(false);
    setOtp('');
    handleSendOTP();
  };

  const handleSignup = async () => {
    if (!name.trim()) {
      showToast('Please enter your name', 'error');
      return;
    }

    if (name.trim().length < 2) {
      showToast('Name must be at least 2 characters', 'error');
      return;
    }

    setLocalLoading(true);

    try {
      // User is already logged in from OTP step, so we use current user UID
      const currentAuthUser = useAuthStore.getState().user;
      // Note: useAuthStore hook value 'user' might be stale if inside closure? 
      // Safest to get fresh state or rely on the fact verifyOtp set it.

      if (!currentAuthUser) {
        throw new Error("No authenticated user found");
      }

      const profileData = {
        name: name.trim(),
        phoneNumber: `+91${phone}`
      };

      // Only add email if it has a value
      if (email.trim()) {
        profileData.email = email.trim();
      }

      await createUserProfile(currentAuthUser.uid, profileData);

      showToast('Account created successfully!', 'success');
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error("Signup Error:", err);
      showToast(err.message || 'Signup failed', 'error');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleClose = () => {
    setStep('options');
    setPhone('');
    setOtp('');
    setName('');
    setEmail('');
    onClose();
  };

  const renderOptionsScreen = () => (
    <View style={styles.content}>
      <View style={[styles.dragHandle, { backgroundColor: colors.border }]} />
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            Login to QuickWear
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Access orders, wallet & deals
          </Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleClose}
          style={styles.closeButtonTop}
        >
          <Ionicons name="close" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <PrimaryButton
        title="Login with Phone"
        onPress={() => setStep('phone')}
        variant="primary"
        size="md"
        fullWidth
        style={styles.button}
        leftIcon={<Ionicons name="call-outline" size={18} color="#FFFFFF" />}
      />

      <PrimaryButton
        title="Create Account"
        onPress={() => {
          if (!phone) {
            setStep('phone');
          } else {
            setStep('signup');
          }
        }}
        variant="outline"
        size="md"
        fullWidth
        style={styles.button}
        leftIcon={<Ionicons name="person-add-outline" size={18} color={colors.primary} />}
      />

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={handleClose}
        style={styles.skipButton}
      >
        <Text style={[styles.skipText, { color: colors.textSecondary }]}>
          Continue as Guest
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderPhoneScreen = () => (
    <View style={styles.content}>
      <View style={[styles.dragHandle, { backgroundColor: colors.border }]} />
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setStep('options')}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            Enter Phone Number
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            We'll send you a verification code
          </Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleClose}
          style={styles.closeButtonTop}
        >
          <Ionicons name="close" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.phoneInputContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.countryCode, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
        >
          <Text style={[styles.countryCodeText, { color: colors.textPrimary }]}>+91</Text>
        </TouchableOpacity>
        <View style={styles.phoneInputWrapper}>
          <InputField
            placeholder="Enter phone number"
            value={phone}
            onChangeText={(text) => setPhone(text.replace(/\D/g, '').slice(0, 10))}
            keyboardType="phone-pad"
            maxLength={10}
            autoFocus
          />
        </View>
      </View>

      <PrimaryButton
        title="Send OTP"
        onPress={handleSendOTP}
        loading={localLoading || authLoading}
        disabled={phone.length < 10 || localLoading || authLoading}
        style={styles.button}
      />

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setStep('signup')}
        style={styles.signupLink}
      >
        <Text style={[styles.signupText, { color: colors.primary }]}>
          New user? Create account
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderOTPScreen = () => (
    <View style={styles.content}>
      <View style={[styles.dragHandle, { backgroundColor: colors.border }]} />
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setStep('phone')}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            Enter OTP
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Code sent to <Text style={{ fontWeight: '600' }}>+91 {phone}</Text>
          </Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleClose}
          style={styles.closeButtonTop}
        >
          <Ionicons name="close" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <OTPInput
        length={6}
        onComplete={(value) => {
          setOtp(value);
          if (value.length === 6) {
            handleVerifyOTP();
          }
        }}
        autoFocus={true}
        resetTrigger={step === 'otp' ? 1 : 0}
      />

      <View style={styles.otpActions}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleResendOTP}
          disabled={!canResend}
          style={[styles.resendButton, { opacity: canResend ? 1 : 0.5 }]}
        >
          <Text style={[styles.resendText, { color: colors.primary }]}>
            {canResend ? 'Resend OTP' : `Resend OTP in ${resendTimer}s`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setStep('phone')}
          style={styles.changeNumberButton}
        >
          <Text style={[styles.changeNumberText, { color: colors.textSecondary }]}>
            Change number
          </Text>
        </TouchableOpacity>
      </View>

      {otp.length === 6 && (
        <PrimaryButton
          title="Verify OTP"
          onPress={handleVerifyOTP}
          loading={localLoading || authLoading}
          disabled={localLoading || authLoading}
          style={styles.button}
        />
      )}
    </View>
  );

  const renderSignupScreen = () => (
    <View style={styles.content}>
      <View style={[styles.dragHandle, { backgroundColor: colors.border }]} />
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setStep('options')}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            Create Account
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Fill in your details
          </Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleClose}
          style={styles.closeButtonTop}
        >
          <Ionicons name="close" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {!phone && (
        <View style={styles.phoneInputContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.countryCode, { backgroundColor: colors.surfaceSecondary, borderColor: colors.border }]}
          >
            <Text style={[styles.countryCodeText, { color: colors.textPrimary }]}>+91</Text>
          </TouchableOpacity>
          <View style={styles.phoneInputWrapper}>
            <InputField
              placeholder="Enter phone number"
              value={phone}
              onChangeText={(text) => setPhone(text.replace(/\D/g, '').slice(0, 10))}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
        </View>
      )}

      <InputField
        label="Full Name"
        placeholder="Enter your full name"
        value={name}
        onChangeText={setName}
        leftIcon={<Ionicons name="person-outline" size={20} color={colors.textSecondary} />}
        style={styles.inputField}
      />

      <InputField
        label="Email (Optional)"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        leftIcon={<Ionicons name="mail-outline" size={20} color={colors.textSecondary} />}
        style={styles.inputField}
      />

      <PrimaryButton
        title="Create Account"
        onPress={handleSignup}
        loading={localLoading || authLoading}
        disabled={!name.trim() || (phone && phone.length < 10) || localLoading || authLoading}
        style={styles.button}
      />

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setStep('phone')}
        style={styles.signupLink}
      >
        <Text style={[styles.signupText, { color: colors.primary }]}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );

  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.backdrop}
          onPress={handleClose}
        />
        <Animated.View
          entering={Platform.OS === 'web' ? undefined : FadeInDown.duration(300)}
          style={[styles.modalContainer, { backgroundColor: colors.surface }]}
        >
          <SafeAreaView edges={['bottom']} style={styles.modalContent}>
            {step === 'options' && renderOptionsScreen()}
            {step === 'phone' && renderPhoneScreen()}
            {step === 'otp' && renderOTPScreen()}
            {step === 'signup' && renderSignupScreen()}
            {Platform.OS === 'web' && (
              <View nativeID="recaptcha-container-modal" style={{ marginTop: 10 }} />
            )}
          </SafeAreaView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    zIndex: 1000,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '60%',
    minHeight: 300,
    ...Platform.select({
      web: {
        boxShadow: '0 -4px 20px rgba(0,0,0,0.15)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
      },
    }),
  },
  modalContent: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  content: {
    gap: spacing.md,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: borderRadius.full,
    alignSelf: 'center',
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerLeft: {
    flex: 1,
  },
  closeButtonTop: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -spacing.xs,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
    marginTop: -spacing.sm,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.2,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: StyleSheet.hairlineWidth,
    height: 56,
    minWidth: 80,
    justifyContent: 'center',
  },
  countryCodeText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  phoneInputWrapper: {
    flex: 1,
  },
  button: {
    marginTop: spacing.xs,
  },
  otpActions: {
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.sm,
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
    paddingVertical: spacing.sm,
  },
  changeNumberText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  skipButton: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  signupLink: {
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  signupText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  inputField: {
    marginBottom: spacing.md,
  },
});

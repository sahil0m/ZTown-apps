import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export const OTPInput = ({ length = 6, onComplete, autoFocus = false, resetTrigger }) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;
  const [otp, setOtp] = React.useState(Array(length).fill(''));
  const inputRefs = useRef([]);
  const focusedIndex = useSharedValue(-1);

  // Reset OTP when resetTrigger changes
  React.useEffect(() => {
    if (resetTrigger) {
      setOtp(Array(length).fill(''));
      inputRefs.current[0]?.focus();
    }
  }, [resetTrigger, length]);

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const handleChange = (text, index) => {
    if (text.length > 1) {
      // Handle paste
      const pastedText = text.slice(0, length);
      const newOtp = [...otp];
      pastedText.split('').forEach((char, i) => {
        if (index + i < length) {
          newOtp[index + i] = char;
        }
      });
      setOtp(newOtp);
      const nextIndex = Math.min(index + pastedText.length, length - 1);
      inputRefs.current[nextIndex]?.focus();
      if (newOtp.every((digit) => digit !== '')) {
        onComplete?.(newOtp.join(''));
      }
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== '')) {
      onComplete?.(newOtp.join(''));
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleFocus = (index) => {
    focusedIndex.value = withSpring(index, { damping: 15, stiffness: 200 });
  };

  const handleBlur = () => {
    focusedIndex.value = withTiming(-1, { duration: 200 });
  };

  const getAnimatedStyle = (index) => {
    return useAnimatedStyle(() => {
      const isFocused = focusedIndex.value === index;
      const scale = withSpring(isFocused ? 1.05 : 1, { damping: 10, stiffness: 200 });
      const borderWidth = withTiming(isFocused ? 2 : StyleSheet.hairlineWidth, { duration: 200 });
      const borderColor = withTiming(
        isFocused ? colors.primary : otp[index] ? colors.success : colors.border,
        { duration: 200 }
      );

      return {
        transform: [{ scale }],
        borderWidth,
        borderColor,
      };
    });
  };

  return (
    <View style={styles.container}>
      {otp.map((digit, index) => {
        const animatedStyle = getAnimatedStyle(index);
        return (
          <Animated.View
            key={index}
            style={[
              styles.inputWrapper,
              {
                backgroundColor: colors.surface,
              },
              animatedStyle,
            ]}
          >
            <AnimatedTextInput
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[styles.input, { color: colors.textPrimary }]}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              onFocus={() => handleFocus(index)}
              onBlur={handleBlur}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              textAlign="center"
            />
          </Animated.View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginVertical: spacing.lg,
  },
  inputWrapper: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 2,
    width: '100%',
    textAlign: 'center',
  },
});


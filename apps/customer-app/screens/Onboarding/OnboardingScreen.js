import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { PrimaryButton } from '../../components/PrimaryButton';

const { width, height } = Dimensions.get('window');

const onboardingSlides = [
  {
    id: 1,
    title: 'Fast Delivery',
    description: 'Get your groceries delivered in minutes, not hours. Fresh products at your doorstep!',
    icon: 'flash',
    color: lightColors.primary,
  },
  {
    id: 2,
    title: 'Fresh Products',
    description: 'Handpicked fresh items from local stores. Quality guaranteed, every time.',
    icon: 'leaf',
    color: '#4CAF50',
  },
  {
    id: 3,
    title: 'Easy Returns',
    description: 'Not satisfied? Return within 24 hours. Hassle-free refunds and replacements.',
    icon: 'refresh',
    color: '#2196F3',
  },
];

export const OnboardingScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideHeight, setSlideHeight] = useState(height * 0.6);

  const handleScroll = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    if (index !== currentIndex && index >= 0 && index < onboardingSlides.length) {
      setCurrentIndex(index);
    }
  };

  const handleNext = () => {
    if (currentIndex < onboardingSlides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      handleContinue();
    }
  };

  const handleContinue = () => {
    navigation.replace('Main');
  };

  const handleSkip = () => {
    navigation.replace('Main');
  };

  const renderSlide = ({ item, index }) => (
    <View style={[styles.slide, { width, height: slideHeight }]}>
      <View style={styles.slideContent}>
        <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
          <Ionicons name={item.icon} size={64} color={item.color} />
        </View>
        <Text style={[styles.title, { color: colors.textPrimary || colors.text }]}>{item.title}</Text>
        <Text style={[styles.description, { color: colors.textSecondary || colors.text }]}>
          {item.description}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      {/* Skip Button */}
      <View style={styles.skipContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleSkip}
          style={styles.skipButton}
        >
          <Text style={[styles.skipText, { color: colors.textSecondary }]}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slides Carousel */}
      <FlatList
        ref={flatListRef}
        data={onboardingSlides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        onLayout={(event) => {
          const { height: listHeight } = event.nativeEvent.layout;
          if (listHeight > 0) {
            setSlideHeight(listHeight);
          }
        }}
        style={styles.carousel}
        contentContainerStyle={styles.carouselContent}
      />

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {onboardingSlides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: currentIndex === index ? colors.primary : colors.border,
                width: currentIndex === index ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <PrimaryButton
          title={currentIndex === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          variant="primary"
          size="lg"
          fullWidth
          rightIcon={
            currentIndex < onboardingSlides.length - 1 ? (
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            ) : null
          }
        />

        <Animated.View entering={FadeIn.duration(400).delay(300)}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleContinue}
            style={styles.continueButton}
          >
            <Text style={[styles.continueText, { color: colors.textSecondary }]}>
              Continue without Login
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    alignItems: 'flex-end',
  },
  skipButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  skipText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  carousel: {
    flex: 1,
  },
  carouselContent: {
    alignItems: 'flex-start',
  },
  slide: {
    width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  slideContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 320,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: spacing.md,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  description: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    marginVertical: spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: borderRadius.full,
  },
  actions: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  continueButton: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  continueText: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
});


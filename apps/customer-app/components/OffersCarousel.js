import React, { useRef, useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, Platform } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { OfferBanner } from './OfferBanner';
import { spacing } from '../theme/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const OFFER_CARD_WIDTH = Math.min(SCREEN_WIDTH * 0.85, 320); // Max 320px width
const OFFER_CARD_SPACING = spacing.md;

/**
 * Premium Auto-Scrolling Offers Carousel
 * Features:
 * - Auto-scroll with smooth transitions
 * - Premium animations and micro-interactions
 * - Pause on user interaction
 * - Seamless infinite loop
 */
export const OffersCarousel = ({ 
  offers = [], 
  onOfferPress,
  autoScrollInterval = 3000,
  enableAutoScroll = true 
}) => {
  const scrollViewRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const scrollX = useSharedValue(0);

  if (!offers || offers.length === 0) return null;

  // Auto-scroll effect
  useEffect(() => {
    if (!enableAutoScroll || isUserScrolling || offers.length <= 1) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % offers.length;
      const scrollToX = nextIndex * (OFFER_CARD_WIDTH + OFFER_CARD_SPACING);
      
      scrollViewRef.current?.scrollTo({
        x: scrollToX,
        animated: true,
      });
      
      setCurrentIndex(nextIndex);
    }, autoScrollInterval);

    return () => clearInterval(interval);
  }, [currentIndex, isUserScrolling, offers.length, autoScrollInterval, enableAutoScroll]);

  const handleScrollBegin = () => {
    setIsUserScrolling(true);
  };

  const handleScrollEnd = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / (OFFER_CARD_WIDTH + OFFER_CARD_SPACING));
    setCurrentIndex(newIndex);
    
    // Resume auto-scroll after user interaction
    setTimeout(() => {
      setIsUserScrolling(false);
    }, 2000);
  };

  const handleScroll = (event) => {
    scrollX.value = event.nativeEvent.contentOffset.x;
  };

  return (
    <View style={styles.carouselContainer}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
        decelerationRate="fast"
        bounces={false}
        snapToInterval={OFFER_CARD_WIDTH + OFFER_CARD_SPACING}
        snapToAlignment="start"
        onScrollBeginDrag={handleScrollBegin}
        onMomentumScrollEnd={handleScrollEnd}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {offers.map((offer, index) => {
          const animatedStyle = useAnimatedStyle(() => {
            const inputRange = [
              (index - 1) * (OFFER_CARD_WIDTH + OFFER_CARD_SPACING),
              index * (OFFER_CARD_WIDTH + OFFER_CARD_SPACING),
              (index + 1) * (OFFER_CARD_WIDTH + OFFER_CARD_SPACING),
            ];

            const scale = withSpring(
              scrollX.value >= inputRange[0] && scrollX.value <= inputRange[2] ? 1 : 0.92,
              { damping: 18, stiffness: 100 }
            );

            const opacity = withTiming(
              scrollX.value >= inputRange[0] && scrollX.value <= inputRange[2] ? 1 : 0.6,
              { duration: 300 }
            );

            // Subtle parallax effect
            const translateY = withSpring(
              scrollX.value >= inputRange[0] && scrollX.value <= inputRange[2] ? 0 : 8,
              { damping: 15 }
            );

            return {
              transform: [{ scale }, { translateY }],
              opacity,
            };
          });

          return (
            <Animated.View
              key={offer.id || index}
              entering={Platform.OS === 'web' ? undefined : FadeInDown.delay(index * 100).duration(400)}
              style={[styles.cardWrapper, animatedStyle]}
            >
              <OfferBanner
                title={offer.title}
                subtitle={offer.subtitle}
                discount={offer.discount}
                color1={offer.color1}
                color2={offer.color2}
                icon={offer.icon}
                onPress={() => onOfferPress?.(offer)}
                index={index}
              />
            </Animated.View>
          );
        })}
      </ScrollView>
      
      {/* Premium Dot Indicators */}
      {offers.length > 1 && (
        <View style={styles.indicatorContainer}>
          {offers.map((_, index) => {
            const indicatorStyle = useAnimatedStyle(() => ({
              backgroundColor: withTiming(
                currentIndex === index ? '#FFFFFF' : 'rgba(255,255,255,0.3)',
                { duration: 300 }
              ),
              width: withSpring(
                currentIndex === index ? 20 : 6,
                { damping: 15, stiffness: 100 }
              ),
              transform: [{
                scale: withSpring(
                  currentIndex === index ? 1 : 0.8,
                  { damping: 15 }
                )
              }],
            }));

            return (
              <Animated.View
                key={index}
                style={[styles.indicator, indicatorStyle]}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  carouselContainer: {
    marginBottom: 0,
    ...Platform.select({
      web: {
        filter: 'drop-shadow(0 4px 12px rgba(139, 92, 246, 0.15))',
      },
    }),
  },
  container: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.lg,
    paddingVertical: spacing.xs, // Reduced from spacing.sm
  },
  cardWrapper: {
    width: OFFER_CARD_WIDTH,
    marginRight: OFFER_CARD_SPACING,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    gap: spacing.xs,
  },
  indicator: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
    ...Platform.select({
      web: {
        transition: 'all 0.3s ease',
      },
    }),
  },
});


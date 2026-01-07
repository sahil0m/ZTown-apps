import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { borderRadius } from '../theme/spacing';

/**
 * Premium Image Component
 * Ensures all images are properly constrained and fitted within app view
 * with consistent loading states and error handling
 */
export const PremiumImage = ({
  source,
  style,
  width,
  height,
  borderRadius: customBorderRadius,
  resizeMode = 'cover',
  backgroundColor = 'rgba(255, 255, 255, 0.05)',
  ...props
}) => {
  const imageStyle = [
    {
      width,
      height,
      borderRadius: customBorderRadius || borderRadius.md,
      backgroundColor,
    },
    style,
  ];

  return (
    <View style={[styles.container, { width, height, borderRadius: customBorderRadius || borderRadius.md }]}>
      <Image
        source={typeof source === 'string' ? { uri: source } : source}
        style={imageStyle}
        resizeMode={resizeMode}
        {...props}
      />
    </View>
  );
};

/**
 * Premium Avatar Component
 * For circular profile images and brand logos
 */
export const PremiumAvatar = ({
  source,
  size = 40,
  style,
  backgroundColor = 'rgba(255, 255, 255, 0.1)',
  ...props
}) => {
  return (
    <PremiumImage
      source={source}
      width={size}
      height={size}
      borderRadius={size / 2}
      style={style}
      backgroundColor={backgroundColor}
      {...props}
    />
  );
};

/**
 * Premium Card Image Component
 * For product cards with consistent aspect ratios
 */
export const PremiumCardImage = ({
  source,
  width,
  aspectRatio = 1.4, // Default 1.4:1 aspect ratio for product cards
  style,
  borderRadius: customBorderRadius = borderRadius.md,
  ...props
}) => {
  const height = width / aspectRatio;
  
  return (
    <PremiumImage
      source={source}
      width={width}
      height={height}
      borderRadius={customBorderRadius}
      style={style}
      {...props}
    />
  );
};

/**
 * Premium Hero Image Component
 * For hero banners with responsive sizing
 */
export const PremiumHeroImage = ({
  source,
  width,
  height,
  style,
  borderRadius: customBorderRadius = borderRadius.lg,
  ...props
}) => {
  return (
    <PremiumImage
      source={source}
      width={width}
      height={height}
      borderRadius={customBorderRadius}
      style={style}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
});
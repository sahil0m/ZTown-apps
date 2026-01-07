import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { CONTAINER_PADDING } from '../theme/layout';

/**
 * Constrained ScrollView Component
 * Ensures horizontal scrollviews don't overflow the app container
 */
export const ConstrainedScrollView = ({ 
  children, 
  horizontal = true,
  showsHorizontalScrollIndicator = false,
  contentContainerStyle,
  style,
  ...props 
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal={horizontal}
        showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
        contentContainerStyle={[
          horizontal && styles.horizontalContent,
          contentContainerStyle
        ]}
        style={[styles.scrollView, style]}
        bounces={false}
        decelerationRate="fast"
        {...props}
      >
        {children}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  scrollView: {
    width: '100%',
  },
  horizontalContent: {
    paddingLeft: CONTAINER_PADDING,
    paddingRight: CONTAINER_PADDING,
  },
});
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const QuickActionCard = ({ 
  title, 
  icon, 
  color, 
  onPress,
  badge 
}) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      style={styles.container}
    >
      <LinearGradient
        colors={[color, color + 'DD']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <Ionicons name={icon} size={28} color="#FFFFFF" />
          <Text style={styles.title}>{title}</Text>
          {badge !== undefined && badge !== null && badge !== 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{String(badge)}</Text>
            </View>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 6,
    borderRadius: 14,
    overflow: 'hidden',
    minWidth: '45%',
    maxWidth: '48%',
    ...(Platform.select({
      web: {
        boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.15)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 3,
      },
    })),
  },
  gradient: {
    padding: 18,
    minHeight: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    minWidth: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 7,
    borderWidth: 2,
    borderColor: 'transparent',
    ...(Platform.select({
      web: {
        boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.2)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
      },
    })),
  },
  badgeText: {
    color: '#121212',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});


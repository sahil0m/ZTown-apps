import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { LinearGradient } from 'expo-linear-gradient';

export const OrderSuccessScreen = ({ navigation, route }) => {
  const { orderId, total } = route.params;
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.content}>
        <Animated.View
          entering={ZoomIn.springify().damping(15)}
          style={styles.iconContainer}
        >
          <View style={[styles.iconCircle, { backgroundColor: colors.primary + '20' }]}>
            <Ionicons name="checkmark-circle" size={80} color={colors.primary} />
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(300)}
        >
          <Text style={[styles.title, { color: colors.text }]}>Order Placed Successfully!</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Your order #{orderId} has been confirmed
          </Text>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(500)}
          style={[styles.orderInfo, { backgroundColor: colors.card }]}
        >
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Order ID</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>{orderId}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Total Amount</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>₹{total}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Estimated Delivery</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>30 minutes</Text>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(700)}
          style={styles.buttons}
        >
          <TouchableOpacity
            onPress={() => navigation.navigate('Orders')}
            style={[styles.button, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.buttonText}>View Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}
            style={[styles.button, styles.buttonOutlined, { borderColor: colors.primary }]}
          >
            <Text style={[styles.buttonTextOutlined, { color: colors.primary }]}>Continue Shopping</Text>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  orderInfo: {
    width: '100%',
    padding: 20,
    borderRadius: 12,
    marginBottom: 32,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonOutlined: {
    backgroundColor: 'transparent',
    borderWidth: 2,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonTextOutlined: {
    fontSize: 16,
    fontWeight: '700',
  },
});


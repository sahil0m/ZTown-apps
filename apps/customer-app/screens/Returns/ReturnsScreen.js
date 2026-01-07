import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { LoginModal } from '../../components/LoginModal';
import { ReturnForm } from '../../components/ReturnForm';

export const ReturnsScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const order = route?.params?.order;
  const [showLoginModal, setShowLoginModal] = useState(false);

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <AppHeader title="Returns" onBack={() => navigation.goBack()} />
        <EmptyState
          icon="return-down-back-outline"
          title="Return Your Orders"
          message="Login to access return requests and track refund status. Hassle-free returns within 24 hours!"
          actionLabel="Login / Sign Up"
          onAction={() => setShowLoginModal(true)}
          iconColor={colors.primary}
        />
        <LoginModal
          visible={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => setShowLoginModal(false)}
        />
      </SafeAreaView>
    );
  }

  const handleReturnSubmit = (data) => {
    // Mock return submission
    alert('Return request submitted successfully!');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Return Request" onBack={() => navigation.goBack()} />

      {order && (
        <View style={[styles.orderCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.orderLabel, { color: colors.textSecondary }]}>Order #{order.id}</Text>
          <Text style={[styles.orderAmount, { color: colors.text }]}>₹{order.total}</Text>
        </View>
      )}

      <ReturnForm onSubmit={handleReturnSubmit} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  placeholder: {
    width: 24,
  },
  orderCard: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  orderLabel: {
    fontSize: 13,
    marginBottom: 4,
  },
  orderAmount: {
    fontSize: 20,
    fontWeight: '700',
  },
});


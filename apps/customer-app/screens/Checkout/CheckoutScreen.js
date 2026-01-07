import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useThemeStore } from '../../store/useThemeStore';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { AppCard } from '../../components/AppCard';
import { LoginModal } from '../../components/LoginModal';
import { TryThenBuyBanner } from '../../components/TryThenBuyBanner';
import { useFirstMount } from '../../hooks/useFirstMount';

export const CheckoutScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { items, getTotal, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const isFirstMount = useFirstMount();
  const [selectedAddress, setSelectedAddress] = useState('Home');
  const [couponCode, setCouponCode] = useState('');
  const [tryThenBuy, setTryThenBuy] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [showLoginModal, setShowLoginModal] = useState(false);

  React.useEffect(() => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
    }
  }, [isAuthenticated]);

  const cartTotal = getTotal();
  const deliveryCharge = cartTotal > 499 ? 0 : 40;
  const discount = couponCode === 'SAVE50' ? 50 : 0;
  const finalTotal = cartTotal + deliveryCharge - discount;

  const handlePlaceOrder = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    if (items.length === 0) {
      alert('Your cart is empty!');
      navigation.goBack();
      return;
    }
    // Mock order placement
    clearCart();
    navigation.replace('OrderSuccess', {
      orderId: `ORD${Date.now()}`,
      total: finalTotal,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Checkout</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Delivery Address</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('AddressSelect')}
            style={[styles.addressCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <Ionicons name="location" size={20} color={colors.primary} />
            <View style={styles.addressDetails}>
              <Text style={[styles.addressLabel, { color: colors.text }]}>{selectedAddress}</Text>
              <Text style={[styles.addressText, { color: colors.textSecondary }]}>
                123 Main Street, City, State - 123456
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Summary</Text>
          {items.map((item, index) => (
            <Animated.View
              key={`${item.id}-${item.size}-${item.variant}`}
              entering={isFirstMount ? FadeInRight.delay(index * 30).duration(200) : undefined}
              style={[styles.orderItem, { backgroundColor: colors.surface }]}
            >
              <Image
                source={{ uri: item.image }}
                style={[styles.orderItemImage, { backgroundColor: colors.surfaceSecondary }]}
                resizeMode="cover"
              />
              <View style={styles.orderItemInfo}>
                <Text style={[styles.orderItemName, { color: colors.text }]} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={[styles.orderItemMeta, { color: colors.textSecondary }]}>
                  {item.size && `Size: ${item.size}`} {item.variant && `• Color: ${item.variant}`}
                </Text>
                <Text style={[styles.orderItemQuantity, { color: colors.textSecondary }]}>
                  Qty: {item.quantity}
                </Text>
              </View>
              <View style={styles.orderItemPriceContainer}>
                <Text style={[styles.orderItemPrice, { color: colors.text }]}>
                  ₹{item.price * item.quantity}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          <TouchableOpacity
            onPress={() => setPaymentMethod('COD')}
            style={[
              styles.paymentOption,
              {
                backgroundColor: paymentMethod === 'COD' ? colors.primary + '20' : colors.surface,
                borderColor: paymentMethod === 'COD' ? colors.primary : colors.border,
              },
            ]}
          >
            <Ionicons name="cash-outline" size={24} color={colors.primary} />
            <Text style={[styles.paymentText, { color: colors.text }]}>Cash on Delivery</Text>
            {paymentMethod === 'COD' && (
              <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TryThenBuyBanner enabled={tryThenBuy} onToggle={() => setTryThenBuy(!tryThenBuy)} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Coupon Code</Text>
          <View style={styles.couponContainer}>
            <TextInput
              style={[styles.couponInput, { backgroundColor: colors.surface, color: colors.text }]}
              placeholder="Enter coupon code"
              placeholderTextColor={colors.textSecondary}
              value={couponCode}
              onChangeText={setCouponCode}
            />
            <TouchableOpacity
              style={[styles.applyButton, { backgroundColor: colors.primary }]}
              onPress={() => {
                if (couponCode === 'SAVE50') {
                  // Already applied
                } else {
                  // Mock coupon validation
                  if (couponCode.trim()) {
                    alert('Invalid coupon code. Try "SAVE50" for ₹50 discount!');
                  }
                }
              }}
            >
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
          {discount > 0 && (
            <Text style={[styles.discountText, { color: colors.primary }]}>
              ✓ Coupon applied! Save ₹{discount}
            </Text>
          )}
        </View>

        <View style={[styles.priceBreakdown, { backgroundColor: colors.card }]}>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Subtotal</Text>
            <Text style={[styles.priceValue, { color: colors.text }]}>₹{cartTotal}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Delivery</Text>
            {deliveryCharge === 0 ? (
              <Text style={[styles.deliveryFree, { color: colors.primary }]}>FREE</Text>
            ) : (
              <Text style={[styles.priceValue, { color: colors.text }]}>₹{deliveryCharge}</Text>
            )}
          </View>
          {discount > 0 && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.primary }]}>Discount</Text>
              <Text style={[styles.priceValue, { color: colors.primary }]}>- ₹{discount}</Text>
            </View>
          )}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.text }]}>₹{finalTotal}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <View style={styles.totalFooter}>
          <Text style={[styles.totalFooterLabel, { color: colors.textSecondary }]}>Total Amount</Text>
          <Text style={[styles.totalFooterValue, { color: colors.text }]}>₹{finalTotal}</Text>
        </View>
        <TouchableOpacity
          onPress={handlePlaceOrder}
          style={[styles.placeOrderButton, { backgroundColor: colors.primary }]}
        >
          <Text style={styles.placeOrderButtonText}>Complete Order</Text>
        </TouchableOpacity>
      </View>

      <LoginModal
        visible={showLoginModal}
        onClose={() => {
          setShowLoginModal(false);
          if (!isAuthenticated) {
            // Optional: navigation.goBack(); 
            // Letting them stay allows them to review cart before logging in again
          }
        }}
        onSuccess={() => setShowLoginModal(false)}
      />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  section: {
    padding: 16,
    paddingBottom: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  addressDetails: {
    flex: 1,
    marginLeft: 12,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 13,
    lineHeight: 18,
  },
  orderItem: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  orderItemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
    // backgroundColor: '#F5F5F5',
  },
  orderItemInfo: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: 8,
  },
  orderItemName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    lineHeight: 20,
  },
  orderItemMeta: {
    fontSize: 12,
    marginBottom: 4,
  },
  orderItemQuantity: {
    fontSize: 12,
    fontWeight: '500',
  },
  orderItemPriceContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  orderItemPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  paymentText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  couponContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  couponInput: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    fontSize: 15,
  },
  applyButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  discountText: {
    fontSize: 13,
    marginTop: 8,
    fontWeight: '600',
  },
  priceBreakdown: {
    padding: 18,
    margin: 16,
    borderRadius: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  deliveryFree: {
    fontSize: 15,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  totalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  totalFooterLabel: {
    fontSize: 14,
  },
  totalFooterValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  placeOrderButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  placeOrderButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});


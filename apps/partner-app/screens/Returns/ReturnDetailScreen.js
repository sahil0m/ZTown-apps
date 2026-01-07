import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { formatDate, formatTime } from '../../utils/helpers';

export const ReturnDetailScreen = ({ route, navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const { returnId } = route.params || {};
  const [selectedAction, setSelectedAction] = useState(null);

  const returnData = {
    id: returnId || 'ret-001',
    orderId: 'order-1234',
    type: 'exchange',
    status: 'pending',
    customerName: 'Priya Sharma',
    customerPhone: '+91 98765 43210',
    customerAddress: '123, MG Road, Bangalore, Karnataka - 560001',
    product: {
      name: 'Cotton T-Shirt',
      size: 'M',
      color: 'Blue',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      price: 499,
      sku: 'TSH-BLU-M-001',
    },
    requestedSize: 'L',
    reason: 'Size too small',
    detailedReason: 'The product fits smaller than expected. Customer needs a larger size.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    ],
    requestedAt: new Date(Date.now() - 45 * 60 * 1000),
    deliveredAt: new Date(Date.now() - 120 * 60 * 1000),
    timeRemaining: '2h 15m',
    pickupScheduled: false,
    refundAmount: 499,
  };

  const handleApprove = () => {
    Alert.alert(
      'Approve Request',
      `Are you sure you want to approve this ${returnData.type} request?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Approve',
          onPress: () => {
            Alert.alert('Success', 'Request approved! Pickup will be scheduled.');
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleReject = () => {
    Alert.alert(
      'Reject Request',
      'Please provide a reason for rejection',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Rejected', 'Request has been rejected.');
            navigation.goBack();
          },
        },
      ]
    );
  };

  const InfoRow = ({ icon, label, value, highlight }) => (
    <View style={styles.infoRow}>
      <View style={[styles.infoIcon, { backgroundColor: brandColors.primary + '12' }]}>
        <Ionicons name={icon} size={20} color={brandColors.primary} />
      </View>
      <View style={styles.infoContent}>
        <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>{label}</Text>
        <Text style={[styles.infoValue, { color: highlight ? brandColors.primary : colors.text }]}>
          {value}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Status Banner */}
        <LinearGradient
          colors={returnData.type === 'return' 
            ? [colors.error + 'CC', colors.error] 
            : [colors.info + 'CC', colors.info]}
          style={styles.statusBanner}
        >
          <View style={styles.bannerContent}>
            <Ionicons
              name={returnData.type === 'return' ? 'return-up-back' : 'swap-horizontal'}
              size={32}
              color="#FFFFFF"
            />
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>
                {returnData.type === 'return' ? 'Return Request' : 'Exchange Request'}
              </Text>
              <Text style={styles.bannerSubtitle}>
                Order #{returnData.orderId}
              </Text>
            </View>
          </View>
          <View style={styles.timerContainer}>
            <Ionicons name="time" size={20} color="#FFFFFF" />
            <Text style={styles.timerText}>{returnData.timeRemaining}</Text>
          </View>
        </LinearGradient>

        {/* Product Details */}
        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Product Details</Text>
          <View style={styles.productContainer}>
            <Image source={{ uri: returnData.product.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { color: colors.text }]}>
                {returnData.product.name}
              </Text>
              <Text style={[styles.productSku, { color: colors.textSecondary }]}>
                SKU: {returnData.product.sku}
              </Text>
              <View style={styles.productSpecs}>
                <View style={styles.specChip}>
                  <Text style={[styles.specText, { color: colors.text }]}>
                    Size: {returnData.product.size}
                  </Text>
                </View>
                <View style={styles.specChip}>
                  <Text style={[styles.specText, { color: colors.text }]}>
                    {returnData.product.color}
                  </Text>
                </View>
              </View>
              <Text style={[styles.productPrice, { color: brandColors.primary }]}>
                ₹{returnData.product.price}
              </Text>
            </View>
          </View>

          {returnData.type === 'exchange' && (
            <View style={styles.exchangeIndicator}>
              <View style={styles.exchangeArrow}>
                <Ionicons name="arrow-down" size={24} color={brandColors.primary} />
              </View>
              <View style={[styles.exchangeInfo, { backgroundColor: brandColors.primary + '12' }]}>
                <Ionicons name="swap-horizontal" size={20} color={brandColors.primary} />
                <Text style={[styles.exchangeText, { color: brandColors.primary }]}>
                  Exchange to Size: {returnData.requestedSize}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Customer Information */}
        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Customer Information</Text>
          <InfoRow icon="person" label="Name" value={returnData.customerName} />
          <InfoRow icon="call" label="Phone" value={returnData.customerPhone} />
          <InfoRow icon="location" label="Address" value={returnData.customerAddress} />
        </View>

        {/* Return Details */}
        <View style={[styles.section, { backgroundColor: colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Request Details</Text>
          <InfoRow icon="alert-circle" label="Reason" value={returnData.reason} />
          <View style={styles.detailedReason}>
            <Text style={[styles.detailedReasonLabel, { color: colors.textSecondary }]}>
              Additional Details:
            </Text>
            <Text style={[styles.detailedReasonText, { color: colors.text }]}>
              {returnData.detailedReason}
            </Text>
          </View>
          <InfoRow 
            icon="calendar" 
            label="Requested On" 
            value={`${formatDate(returnData.requestedAt)} at ${formatTime(returnData.requestedAt)}`} 
          />
          <InfoRow 
            icon="checkmark-circle" 
            label="Delivered On" 
            value={`${formatDate(returnData.deliveredAt)} at ${formatTime(returnData.deliveredAt)}`} 
          />
        </View>

        {/* Product Images */}
        {returnData.images && returnData.images.length > 0 && (
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Product Images</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesScroll}>
              {returnData.images.map((img, index) => (
                <Image key={index} source={{ uri: img }} style={styles.returnImage} />
              ))}
            </ScrollView>
          </View>
        )}

        {/* Refund Information */}
        {returnData.type === 'return' && (
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Refund Information</Text>
            <View style={styles.refundBox}>
              <View style={styles.refundRow}>
                <Text style={[styles.refundLabel, { color: colors.textSecondary }]}>
                  Refund Amount
                </Text>
                <Text style={[styles.refundAmount, { color: brandColors.primary }]}>
                  ₹{returnData.refundAmount}
                </Text>
              </View>
              <Text style={[styles.refundNote, { color: colors.textSecondary }]}>
                Amount will be refunded to customer's original payment method within 5-7 business days
              </Text>
            </View>
          </View>
        )}

        {/* Policy Note */}
        <View style={[styles.policyNote, { backgroundColor: colors.info + '12' }]}>
          <Ionicons name="information-circle" size={20} color={colors.info} />
          <Text style={[styles.policyText, { color: colors.info }]}>
            As per our 3-hour return policy, you must respond to this request within the time limit
          </Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Action Buttons */}
      {returnData.status === 'pending' && (
        <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
          <TouchableOpacity
            style={[styles.footerButton, styles.rejectFooterButton, { backgroundColor: colors.error + '12', borderColor: colors.error + '30', borderWidth: 1.5 }]}
            onPress={handleReject}
            activeOpacity={0.85}
          >
            <Ionicons name="close-circle" size={22} color={colors.error} />
            <Text style={[styles.footerButtonText, { color: colors.error }]}>Reject</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.footerButton, { flex: 1.5 }]}
            onPress={handleApprove}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[brandColors.gradientStart, brandColors.primary]}
              style={styles.footerButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="checkmark-circle" size={22} color="#FFFFFF" />
              <Text style={styles.footerButtonTextWhite}>Approve Request</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  statusBanner: {
    padding: 24,
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
    borderRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  bannerText: {
    marginLeft: 16,
    flex: 1,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 0.2,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    gap: 8,
  },
  timerText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 18,
    letterSpacing: -0.3,
  },
  productContainer: {
    flexDirection: 'row',
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 18,
    backgroundColor: '#F5F5F5',
  },
  productInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  productSku: {
    fontSize: 12,
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  productSpecs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  specChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  specText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  exchangeIndicator: {
    marginTop: 20,
    alignItems: 'center',
  },
  exchangeArrow: {
    marginBottom: 12,
  },
  exchangeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    gap: 10,
  },
  exchangeText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoContent: {
    flex: 1,
    justifyContent: 'center',
  },
  infoLabel: {
    fontSize: 13,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  detailedReason: {
    marginTop: 8,
    marginBottom: 16,
  },
  detailedReasonLabel: {
    fontSize: 13,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  detailedReasonText: {
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 0.1,
  },
  imagesScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  returnImage: {
    width: 150,
    height: 150,
    borderRadius: 16,
    marginRight: 12,
    backgroundColor: '#F5F5F5',
  },
  refundBox: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  refundRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  refundLabel: {
    fontSize: 15,
    letterSpacing: 0.1,
  },
  refundAmount: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  refundNote: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  policyNote: {
    flexDirection: 'row',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    gap: 12,
  },
  policyText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  footer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    gap: 12,
  },
  footerButton: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },
  rejectFooterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  footerButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  footerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  footerButtonTextWhite: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

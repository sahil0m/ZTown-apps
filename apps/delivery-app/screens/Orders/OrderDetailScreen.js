import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useOrdersStore } from '../../store/useOrdersStore';
import { lightColors, darkColors } from '../../theme';
import { deliveryOrders } from '../../data/mockData';

const statusTimeline = [
  { id: 'pending', label: 'Order Received', icon: 'time-outline' },
  { id: 'accepted', label: 'Accepted', icon: 'checkmark-circle-outline' },
  { id: 'picked_up', label: 'Picked Up', icon: 'cube-outline' },
  { id: 'delivered', label: 'Delivered', icon: 'checkmark-circle' },
];

export const OrderDetailScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { orders, acceptOrder, rejectOrder, markAsPicked, markAsDelivered } = useOrdersStore();
  const colors = isDark ? darkColors : lightColors;
  const orderId = route?.params?.orderId;
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const foundOrder = orders.find(o => o.id === orderId) || 
                      deliveryOrders.find(o => o.id === orderId);
    if (foundOrder) {
      setOrder(foundOrder);
    }
  }, [orderId, orders]);

  if (!order) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: colors.text }]}>Loading order...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleCall = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleAccept = () => {
    Alert.alert(
      'Accept Order',
      'Are you sure you want to accept this order?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: () => {
            acceptOrder(order.id);
            setOrder(prev => ({ ...prev, status: 'accepted', acceptedAt: new Date().toISOString() }));
            Alert.alert('Success', 'Order accepted successfully');
          },
        },
      ]
    );
  };

  const handleReject = () => {
    Alert.alert(
      'Reject Order',
      'Are you sure you want to reject this order?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: () => {
            rejectOrder(order.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleMarkAsPicked = () => {
    Alert.alert(
      'Mark as Picked',
      'Have you picked up the order from the shop?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            markAsPicked(order.id);
            setOrder(prev => ({ ...prev, status: 'picked_up', pickedAt: new Date().toISOString() }));
          },
        },
      ]
    );
  };

  const handleMarkAsDelivered = () => {
    Alert.alert(
      'Mark as Delivered',
      'Have you delivered the order to the customer?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            markAsDelivered(order.id);
            setOrder(prev => ({ ...prev, status: 'delivered', deliveredAt: new Date().toISOString() }));
            Alert.alert('Success', 'Order marked as delivered!');
          },
        },
      ]
    );
  };

  const handleNavigation = () => {
    if (order.status === 'accepted') {
      navigation.navigate('MapNavigation', { 
        orderId: order.id,
        pickupLocation: order.pickupLocation,
        deliveryLocation: order.deliveryLocation,
      });
    } else if (order.status === 'picked_up') {
      navigation.navigate('MapNavigation', { 
        orderId: order.id,
        currentLocation: order.pickupLocation,
        deliveryLocation: order.deliveryLocation,
      });
    }
  };

  const getStatusIndex = () => {
    switch (order.status) {
      case 'pending': return 0;
      case 'accepted': return 1;
      case 'picked_up': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const currentStatusIndex = getStatusIndex();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Order Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Order Status Timeline */}
        <View style={[styles.timelineCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Status</Text>
          <View style={styles.timeline}>
            {statusTimeline.map((step, index) => {
              const isCompleted = index <= currentStatusIndex;
              const isCurrent = index === currentStatusIndex;
              return (
                <View key={step.id} style={styles.timelineItem}>
                  <View style={styles.timelineLine}>
                    <View
                      style={[
                        styles.timelineDot,
                        {
                          backgroundColor: isCompleted ? colors.primary : colors.border,
                          borderColor: isCompleted ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      {isCompleted && (
                        <Ionicons name={step.icon} size={16} color="#FFFFFF" />
                      )}
                    </View>
                    {index < statusTimeline.length - 1 && (
                      <View
                        style={[
                          styles.timelineLineConnector,
                          { backgroundColor: isCompleted ? colors.primary : colors.border },
                        ]}
                      />
                    )}
                  </View>
                  <View style={styles.timelineContent}>
                    <Text
                      style={[
                        styles.timelineLabel,
                        {
                          color: isCurrent ? colors.primary : isCompleted ? colors.text : colors.textSecondary,
                          fontWeight: isCurrent ? '600' : '400',
                        },
                      ]}
                    >
                      {step.label}
                    </Text>
                    {isCurrent && order[`${step.id}At`] && (
                      <Text style={[styles.timelineTime, { color: colors.textSecondary }]}>
                        {new Date(order[`${step.id}At`]).toLocaleString()}
                      </Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Customer Info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Customer Details</Text>
          <View style={styles.infoRow}>
            <Ionicons name="person" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Name</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{order.customerName}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Phone</Text>
              <TouchableOpacity onPress={() => handleCall(order.customerPhone)}>
                <Text style={[styles.infoValue, { color: colors.primary }]}>{order.customerPhone}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Pickup Location */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Pickup Location</Text>
          <View style={styles.locationRow}>
            <Ionicons name="storefront" size={20} color={colors.primary} />
            <View style={styles.locationContent}>
              <Text style={[styles.locationName, { color: colors.text }]}>{order.shopName}</Text>
              <Text style={[styles.locationAddress, { color: colors.textSecondary }]}>
                {order.pickupAddress}
              </Text>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => handleCall(order.shopPhone)}
                style={styles.callButton}
              >
                <Ionicons name="call-outline" size={16} color={colors.primary} />
                <Text style={[styles.callButtonText, { color: colors.primary }]}>
                  Call Shop
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Delivery Location */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Delivery Location</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={20} color={colors.error} />
            <View style={styles.locationContent}>
              <Text style={[styles.locationAddress, { color: colors.textSecondary }]}>
                {order.deliveryAddress}
              </Text>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => handleCall(order.customerPhone)}
                style={styles.callButton}
              >
                <Ionicons name="call-outline" size={16} color={colors.primary} />
                <Text style={[styles.callButtonText, { color: colors.primary }]}>
                  Call Customer
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Order Items */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Items</Text>
          {order.items.map((item, index) => (
            <View key={index} style={styles.orderItem}>
              <View style={styles.orderItemLeft}>
                <Text style={[styles.orderItemName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.orderItemDetails, { color: colors.textSecondary }]}>
                  Quantity: {item.quantity}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Payment & Delivery Info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment & Delivery</Text>
          <View style={styles.paymentRow}>
            <Text style={[styles.paymentLabel, { color: colors.textSecondary }]}>Payment Method</Text>
            <Text style={[styles.paymentValue, { color: colors.text }]}>{order.paymentType}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={[styles.paymentLabel, { color: colors.textSecondary }]}>Estimated Distance</Text>
            <Text style={[styles.paymentValue, { color: colors.text }]}>{order.estimatedDistance}</Text>
          </View>
          <View style={styles.paymentRow}>
            <Text style={[styles.paymentLabel, { color: colors.textSecondary }]}>Estimated Time</Text>
            <Text style={[styles.paymentValue, { color: colors.text }]}>{order.estimatedTime}</Text>
          </View>
          <View style={[styles.paymentRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Delivery Fee</Text>
            <Text style={[styles.totalValue, { color: colors.text }]}>
              ₹{order.deliveryFee}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={[styles.actionBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        {order.status === 'pending' && (
          <>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={handleReject}
              style={[styles.actionButton, styles.rejectButton, { borderColor: colors.error }]}
            >
              <Ionicons name="close-circle" size={20} color={colors.error} />
              <Text style={[styles.actionButtonText, { color: colors.error }]}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleAccept}
              style={[styles.actionButton, styles.acceptButton]}
            >
              <LinearGradient
                colors={[colors.primary, colors.primary + 'DD']}
                style={styles.gradientButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                <Text style={styles.gradientButtonText}>Accept Order</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
        {order.status === 'accepted' && (
          <>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={handleNavigation}
              style={[styles.actionButton, styles.navigateButton, { backgroundColor: colors.info + '20', borderColor: colors.info }]}
            >
              <Ionicons name="navigate" size={20} color={colors.info} />
              <Text style={[styles.actionButtonText, { color: colors.info }]}>Navigate to Pickup</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleMarkAsPicked}
              style={[styles.actionButton, styles.pickButton]}
            >
              <LinearGradient
                colors={[colors.primary, colors.primary + 'DD']}
                style={styles.gradientButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Ionicons name="cube" size={20} color="#FFFFFF" />
                <Text style={styles.gradientButtonText}>Mark as Picked</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
        {order.status === 'picked_up' && (
          <>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={handleNavigation}
              style={[styles.actionButton, styles.navigateButton, { backgroundColor: colors.error + '20', borderColor: colors.error }]}
            >
              <Ionicons name="navigate" size={20} color={colors.error} />
              <Text style={[styles.actionButtonText, { color: colors.error }]}>Navigate to Delivery</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleMarkAsDelivered}
              style={[styles.actionButton, styles.deliverButton]}
            >
              <LinearGradient
                colors={[colors.success, colors.success + 'DD']}
                style={styles.gradientButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                <Text style={styles.gradientButtonText}>Mark as Delivered</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  timelineCard: {
    padding: 18,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 20,
  },
  section: {
    padding: 18,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  timeline: {
    marginTop: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineLine: {
    marginRight: 16,
    alignItems: 'center',
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineLineConnector: {
    width: 2,
    height: 40,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
  },
  timelineLabel: {
    fontSize: 15,
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  timelineTime: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  locationRow: {
    flexDirection: 'row',
    gap: 12,
  },
  locationContent: {
    flex: 1,
  },
  locationName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  locationAddress: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
  },
  callButtonText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  orderItemLeft: {
    flex: 1,
  },
  orderItemName: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  orderItemDetails: {
    fontSize: 13,
    letterSpacing: 0.1,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  paymentLabel: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  paymentValue: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  rejectButton: {
    borderWidth: 1,
  },
  acceptButton: {
    overflow: 'hidden',
  },
  navigateButton: {
    borderWidth: 1,
  },
  pickButton: {
    overflow: 'hidden',
  },
  deliverButton: {
    overflow: 'hidden',
  },
  gradientButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  gradientButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});



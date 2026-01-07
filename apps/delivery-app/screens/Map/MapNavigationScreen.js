import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useOrdersStore } from '../../store/useOrdersStore';
import { lightColors, darkColors } from '../../theme';

export const MapNavigationScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { orders } = useOrdersStore();
  const colors = isDark ? darkColors : lightColors;
  const { orderId, pickupLocation, deliveryLocation, currentLocation } = route?.params || {};
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (orderId) {
      const foundOrder = orders.find(o => o.id === orderId);
      if (foundOrder) {
        setOrder(foundOrder);
      }
    }
  }, [orderId, orders]);

  const targetLocation = order?.status === 'accepted' ? order.pickupLocation : order?.deliveryLocation || deliveryLocation;
  const isPickedUp = order?.status === 'picked_up';

  const handleStartNavigation = () => {
    Alert.alert(
      'Start Navigation',
      `Navigate to ${isPickedUp ? 'delivery location' : 'pickup location'}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start',
          onPress: () => {
            // In real app, this would open Google Maps or Apple Maps
            Alert.alert('Navigation Started', 'Opening navigation app...');
          },
        },
      ]
    );
  };

  const mockDistance = '5.2 km';
  const mockTime = '18 mins';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Navigation</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Mock Map View */}
      <View style={styles.mapContainer}>
        <View style={[styles.mapPlaceholder, { backgroundColor: colors.surface }]}>
          <Ionicons name="map-outline" size={64} color={colors.textSecondary} />
          <Text style={[styles.mapPlaceholderText, { color: colors.textSecondary }]}>
            Map View
          </Text>
          <Text style={[styles.mapPlaceholderSubtext, { color: colors.textSecondary }]}>
            {isPickedUp ? 'Navigate to delivery location' : 'Navigate to pickup location'}
          </Text>
        </View>

        {/* Location Pins */}
        <View style={styles.locationPins}>
          {!isPickedUp && (
            <View style={[styles.pin, styles.pickupPin, { left: '20%', top: '30%' }]}>
              <Ionicons name="storefront" size={24} color="#FFFFFF" />
              <Text style={styles.pinLabel}>Pickup</Text>
            </View>
          )}
          <View style={[styles.pin, styles.deliveryPin, { right: '20%', bottom: '30%' }]}>
            <Ionicons name="location" size={24} color="#FFFFFF" />
            <Text style={styles.pinLabel}>{isPickedUp ? 'Delivery' : 'Drop'}</Text>
          </View>
        </View>
      </View>

      {/* Location Info Card */}
      <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.locationInfo}>
          <View style={styles.locationInfoHeader}>
            <Ionicons 
              name={isPickedUp ? "location" : "storefront"} 
              size={24} 
              color={isPickedUp ? colors.error : colors.primary} 
            />
            <View style={styles.locationInfoContent}>
              <Text style={[styles.locationLabel, { color: colors.textSecondary }]}>
                {isPickedUp ? 'Deliver To' : 'Pickup From'}
              </Text>
              <Text style={[styles.locationAddress, { color: colors.text }]} numberOfLines={2}>
                {isPickedUp 
                  ? (order?.deliveryAddress || 'Delivery Address')
                  : (order?.pickupAddress || 'Pickup Address')
                }
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.distanceInfo}>
          <View style={styles.distanceItem}>
            <Ionicons name="navigate-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.distanceText, { color: colors.text }]}>{mockDistance}</Text>
          </View>
          <View style={styles.distanceItem}>
            <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.distanceText, { color: colors.text }]}>{mockTime}</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={[styles.actionBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
            const phone = isPickedUp ? order?.customerPhone : order?.shopPhone;
            if (phone) {
              Alert.alert('Call', `Call ${isPickedUp ? 'customer' : 'shop'}?`, [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Call', onPress: () => {
                  // In real app, use Linking.openURL(`tel:${phone}`)
                  Alert.alert('Call', `Calling ${phone}...`);
                }},
              ]);
            }
          }}
          style={[styles.actionButton, styles.callButton, { borderColor: colors.border }]}
        >
          <Ionicons name="call-outline" size={20} color={colors.primary} />
          <Text style={[styles.actionButtonText, { color: colors.primary }]}>
            {isPickedUp ? 'Call Customer' : 'Call Shop'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleStartNavigation}
          style={[styles.actionButton, styles.navigateButton]}
        >
          <LinearGradient
            colors={[colors.primary, colors.primary + 'DD']}
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="navigate" size={20} color="#FFFFFF" />
            <Text style={styles.gradientButtonText}>Start Navigation</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    letterSpacing: 0.2,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    marginTop: 8,
    letterSpacing: 0.1,
  },
  locationPins: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  pin: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    ...(Platform.select({
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.3)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
      },
    })),
  },
  pickupPin: {
    backgroundColor: '#00C853',
  },
  deliveryPin: {
    backgroundColor: '#F44336',
  },
  pinLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.2,
  },
  infoCard: {
    padding: 18,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    margin: 20,
    ...(Platform.select({
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 6,
      },
    })),
  },
  locationInfo: {
    marginBottom: 16,
  },
  locationInfoHeader: {
    flexDirection: 'row',
    gap: 12,
  },
  locationInfoContent: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  locationAddress: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.1,
    lineHeight: 20,
  },
  distanceInfo: {
    flexDirection: 'row',
    gap: 24,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  distanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  distanceText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  actionBar: {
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
  callButton: {
    borderWidth: 1,
  },
  navigateButton: {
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



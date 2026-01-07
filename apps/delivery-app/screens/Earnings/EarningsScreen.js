import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useEarningsStore } from '../../store/useEarningsStore';
import { lightColors, darkColors } from '../../theme';
import { deliveryHistory } from '../../data/mockData';

const timeFilters = ['today', 'weekly', 'monthly'];

export const EarningsScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { earnings } = useEarningsStore();
  const colors = isDark ? darkColors : lightColors;
  const [activeFilter, setActiveFilter] = useState('today');

  const currentEarnings = earnings[activeFilter] || earnings.today;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Earnings</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Time Filter Tabs */}
      <View style={[styles.filterContainer, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContent}
        >
          {timeFilters.map((filter) => (
            <TouchableOpacity
              key={filter}
              activeOpacity={0.6}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterTab,
                activeFilter === filter && [styles.filterTabActive, { backgroundColor: colors.primary }],
              ]}
            >
              <Text
                style={[
                  styles.filterTabText,
                  {
                    color: activeFilter === filter ? '#FFFFFF' : colors.textSecondary,
                    fontWeight: activeFilter === filter ? '600' : '400',
                  },
                ]}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Summary Cards */}
        <View style={styles.summaryCards}>
          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.summaryIcon, { backgroundColor: colors.success + '20' }]}>
              <Ionicons name="cash-outline" size={28} color={colors.success} />
            </View>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              ₹{currentEarnings.amount.toLocaleString()}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Total Earnings</Text>
          </View>

          <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.summaryIcon, { backgroundColor: colors.primary + '20' }]}>
              <Ionicons name="bicycle" size={28} color={colors.primary} />
            </View>
            <Text style={[styles.summaryValue, { color: colors.text }]}>
              {currentEarnings.deliveries}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Deliveries</Text>
          </View>
        </View>

        {/* Chart Placeholder */}
        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Earnings Trend</Text>
          <View style={[styles.chartPlaceholder, { backgroundColor: colors.surface }]}>
            <Ionicons name="bar-chart-outline" size={48} color={colors.textSecondary} />
            <Text style={[styles.chartPlaceholderText, { color: colors.textSecondary }]}>
              Chart visualization would appear here
            </Text>
          </View>
        </View>

        {/* Delivery History */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Deliveries</Text>
          {deliveryHistory.map((delivery) => (
            <View key={delivery.id} style={[styles.deliveryItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.deliveryItemLeft}>
                <View style={[styles.deliveryIcon, { backgroundColor: colors.primary + '20' }]}>
                  <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
                </View>
                <View style={styles.deliveryInfo}>
                  <Text style={[styles.deliveryOrderId, { color: colors.text }]}>{delivery.orderId}</Text>
                  <Text style={[styles.deliveryCustomer, { color: colors.textSecondary }]}>
                    {delivery.customerName}
                  </Text>
                  <Text style={[styles.deliveryDate, { color: colors.textSecondary }]}>
                    {new Date(delivery.date).toLocaleString()}
                  </Text>
                </View>
              </View>
              <View style={styles.deliveryItemRight}>
                <Text style={[styles.deliveryAmount, { color: colors.text }]}>₹{delivery.amount}</Text>
                {delivery.rating && (
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={14} color={colors.warning} />
                    <Text style={[styles.ratingText, { color: colors.textSecondary }]}>
                      {delivery.rating}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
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
  filterContainer: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  filterContent: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 10,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 10,
    minHeight: 36,
  },
  filterTabActive: {
    borderRadius: 20,
  },
  filterTabText: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  summaryCards: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    alignItems: 'center',
    ...(Platform.select({
      web: {
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
      },
    })),
  },
  summaryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryValue: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  summaryLabel: {
    fontSize: 13,
    textAlign: 'center',
    letterSpacing: 0.1,
    lineHeight: 18,
  },
  chartCard: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  chartPlaceholder: {
    height: 200,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartPlaceholderText: {
    fontSize: 14,
    marginTop: 12,
    letterSpacing: 0.1,
  },
  section: {
    marginBottom: 32,
  },
  deliveryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    marginBottom: 12,
    ...(Platform.select({
      web: {
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
      },
    })),
  },
  deliveryItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  deliveryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryOrderId: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  deliveryCustomer: {
    fontSize: 14,
    marginBottom: 2,
    letterSpacing: 0.1,
  },
  deliveryDate: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
  deliveryItemRight: {
    alignItems: 'flex-end',
  },
  deliveryAmount: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
});



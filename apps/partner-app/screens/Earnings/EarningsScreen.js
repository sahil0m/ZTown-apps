import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { todayStats, weeklyStats, monthlyStats } from '../../data/mockData';

export const EarningsScreen = () => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const periods = [
    { id: 'today', label: 'Today', data: todayStats },
    { id: 'week', label: 'This Week', data: weeklyStats },
    { id: 'month', label: 'This Month', data: monthlyStats },
  ];

  const currentData = periods.find(p => p.id === selectedPeriod)?.data || todayStats;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <LinearGradient
        colors={[brandColors.gradientStart, brandColors.primary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Earnings</Text>
        <View style={styles.totalEarnings}>
          <Text style={styles.totalLabel}>Total Revenue</Text>
          <Text style={styles.totalAmount}>₹{currentData.revenue.toLocaleString()}</Text>
        </View>
      </LinearGradient>

      {/* Period Selector */}
      <View style={styles.periodSelector}>
        {periods.map((period) => (
          <TouchableOpacity
            key={period.id}
            style={[
              styles.periodButton,
              selectedPeriod === period.id && { backgroundColor: brandColors.primary },
              { borderColor: colors.border },
            ]}
            onPress={() => setSelectedPeriod(period.id)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.periodButtonText,
                { color: selectedPeriod === period.id ? '#FFFFFF' : colors.text },
              ]}
            >
              {period.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.statIcon, { backgroundColor: brandColors.primary + '20' }]}>
              <Ionicons name="cart" size={24} color={brandColors.primary} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{currentData.orders}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Orders</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.success + '20' }]}>
              <Ionicons name="people" size={24} color={colors.success} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{currentData.customers}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Customers</Text>
          </View>

          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.statIcon, { backgroundColor: colors.info + '20' }]}>
              <Ionicons name="trending-up" size={24} color={colors.info} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>₹{currentData.avgOrderValue}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Avg Order</Text>
          </View>
        </View>

        {/* Breakdown */}
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Revenue Breakdown</Text>
          
          <View style={styles.breakdownRow}>
            <Text style={[styles.breakdownLabel, { color: colors.textSecondary }]}>Gross Revenue</Text>
            <Text style={[styles.breakdownValue, { color: colors.text }]}>₹{currentData.revenue.toLocaleString()}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.breakdownLabel, { color: colors.textSecondary }]}>Platform Fee (5%)</Text>
            <Text style={[styles.breakdownValue, { color: colors.error }]}>- ₹{(currentData.revenue * 0.05).toFixed(0)}</Text>
          </View>

          <View style={styles.breakdownRow}>
            <Text style={[styles.breakdownLabel, { color: colors.textSecondary }]}>GST (18%)</Text>
            <Text style={[styles.breakdownValue, { color: colors.error }]}>- ₹{(currentData.revenue * 0.18).toFixed(0)}</Text>
          </View>

          <View style={[styles.breakdownRow, styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Net Earnings</Text>
            <Text style={[styles.totalValue, { color: brandColors.primary }]}>
              ₹{(currentData.revenue * 0.77).toFixed(0)}
            </Text>
          </View>
        </View>

        {/* Payout Info */}
        <View style={[styles.card, { backgroundColor: colors.surface }]}>
          <View style={styles.payoutHeader}>
            <Ionicons name="wallet" size={24} color={brandColors.primary} />
            <Text style={[styles.cardTitle, { color: colors.text }]}>Next Payout</Text>
          </View>
          <Text style={[styles.payoutAmount, { color: brandColors.primary }]}>₹{(currentData.revenue * 0.77).toFixed(0)}</Text>
          <Text style={[styles.payoutDate, { color: colors.textSecondary }]}>Expected on 15th Jan 2026</Text>
          
          <TouchableOpacity style={[styles.payoutButton, { backgroundColor: brandColors.primary + '15' }]} activeOpacity={0.7}>
            <Text style={[styles.payoutButtonText, { color: brandColors.primary }]}>View Payout History</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  totalEarnings: {
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  periodSelector: {
    flexDirection: 'row',
    padding: 20,
    gap: 16,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  periodButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
    marginBottom: 24,
  },
  statCard: {
    width: '31%',
    margin: '1%',
    padding: 20,
    borderRadius: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  statIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  statValue: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 13,
    textAlign: 'center',
  },
  card: {
    padding: 24,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  breakdownLabel: {
    fontSize: 15,
  },
  breakdownValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1.5,
    paddingTop: 16,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 17,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  payoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  payoutAmount: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 10,
  },
  payoutDate: {
    fontSize: 15,
    marginBottom: 20,
  },
  payoutButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  payoutButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
});

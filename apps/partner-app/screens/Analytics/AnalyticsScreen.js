import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { weeklyStats, monthlyStats, salesTrend, popularProducts, peakHours } from '../../data/mockData';

const { width } = Dimensions.get('window');

export const AnalyticsScreen = () => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const stats = selectedPeriod === 'week' ? weeklyStats : monthlyStats;

  const StatCard = ({ icon, label, value, trend, color }) => (
    <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
      <View style={[styles.statIconContainer, { backgroundColor: color + '15' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
      {trend && (
        <View style={styles.trendContainer}>
          <Ionicons 
            name={trend > 0 ? 'trending-up' : 'trending-down'} 
            size={14} 
            color={trend > 0 ? colors.success : colors.error} 
          />
          <Text style={[styles.statTrend, { color: trend > 0 ? colors.success : colors.error }]}>
            {Math.abs(trend)}%
          </Text>
        </View>
      )}
    </View>
  );

  const ChartBar = ({ day, sales, maxSales }) => {
    const height = (sales / maxSales) * 120;
    return (
      <View style={styles.chartBarContainer}>
        <View style={styles.chartBarWrapper}>
          <LinearGradient
            colors={[brandColors.gradientStart, brandColors.primary]}
            style={[styles.chartBar, { height }]}
          />
        </View>
        <Text style={[styles.chartLabel, { color: colors.textSecondary }]}>{day}</Text>
        <Text style={[styles.chartValue, { color: colors.text }]}>
          ₹{(sales / 1000).toFixed(1)}k
        </Text>
      </View>
    );
  };

  const maxSales = Math.max(...salesTrend.map(d => d.sales));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Analytics</Text>
        <View style={styles.periodSelector}>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'week' && { backgroundColor: brandColors.primary },
              { borderColor: colors.border }
            ]}
            onPress={() => setSelectedPeriod('week')}
          >
            <Text style={[
              styles.periodText,
              { color: selectedPeriod === 'week' ? '#FFFFFF' : colors.text }
            ]}>
              Week
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'month' && { backgroundColor: brandColors.primary },
              { borderColor: colors.border }
            ]}
            onPress={() => setSelectedPeriod('month')}
          >
            <Text style={[
              styles.periodText,
              { color: selectedPeriod === 'month' ? '#FFFFFF' : colors.text }
            ]}>
              Month
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Key Metrics */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Key Metrics</Text>
          <View style={styles.statsGrid}>
            <StatCard 
              icon="cash" 
              label="Revenue" 
              value={`₹${(stats.revenue / 1000).toFixed(1)}k`} 
              trend={12.5}
              color={colors.success}
            />
            <StatCard 
              icon="cart" 
              label="Orders" 
              value={stats.orders} 
              trend={8.3}
              color={brandColors.primary}
            />
            <StatCard 
              icon="people" 
              label="Customers" 
              value={stats.customers} 
              trend={15.7}
              color={colors.info}
            />
            <StatCard 
              icon="trending-up" 
              label="Avg Order" 
              value={`₹${stats.avgOrderValue}`} 
              trend={-2.1}
              color={colors.warning}
            />
          </View>
        </View>

        {/* Sales Trend */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Sales Trend</Text>
          <View style={[styles.chartContainer, { backgroundColor: colors.surface }]}>
            <View style={styles.chart}>
              {salesTrend.map((data) => (
                <ChartBar 
                  key={data.day} 
                  day={data.day} 
                  sales={data.sales} 
                  maxSales={maxSales}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Popular Products */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Top Products</Text>
          {popularProducts.map((product, index) => (
            <View 
              key={product.name} 
              style={[styles.productCard, { backgroundColor: colors.surface }]}
            >
              <View style={styles.productRank}>
                <Text style={[styles.rankText, { color: brandColors.primary }]}>#{index + 1}</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={[styles.productName, { color: colors.text }]}>{product.name}</Text>
                <Text style={[styles.productStats, { color: colors.textSecondary }]}>
                  {product.sales} sales • ₹{(product.revenue / 1000).toFixed(1)}k revenue
                </Text>
              </View>
              <View style={styles.productProgress}>
                <View style={[styles.progressBar, { backgroundColor: colors.borderLight }]}>
                  <LinearGradient
                    colors={[brandColors.gradientStart, brandColors.primary]}
                    style={[styles.progressFill, { width: `${(product.sales / 156) * 100}%` }]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Peak Hours */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Peak Hours</Text>
          <View style={[styles.peakHoursContainer, { backgroundColor: colors.surface }]}>
            {peakHours.map((hour) => (
              <View key={hour.hour} style={styles.peakHourItem}>
                <Text style={[styles.peakHourTime, { color: colors.text }]}>{hour.hour}</Text>
                <View style={styles.peakHourBar}>
                  <View style={[styles.peakHourBarBg, { backgroundColor: colors.borderLight }]}>
                    <LinearGradient
                      colors={[brandColors.gradientStart, brandColors.primary]}
                      style={[styles.peakHourBarFill, { width: `${(hour.orders / 22) * 100}%` }]}
                    />
                  </View>
                  <Text style={[styles.peakHourOrders, { color: colors.textSecondary }]}>
                    {hour.orders}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: { fontSize: 28, fontWeight: '700' },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 2,
  },
  periodButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 2,
    borderWidth: 1,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: { flex: 1, padding: 20 },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  statCard: { 
    width: '48%', 
    margin: '1%', 
    padding: 20, 
    borderRadius: 20, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  statIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: { fontSize: 24, fontWeight: '700', marginTop: 8 },
  statLabel: { fontSize: 13, marginTop: 6 },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  statTrend: { fontSize: 13, fontWeight: '600' },
  chartContainer: {
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
  },
  chartBarContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  chartBarWrapper: {
    width: '80%',
    alignItems: 'center',
    marginBottom: 8,
  },
  chartBar: {
    width: '100%',
    borderRadius: 8,
    minHeight: 20,
  },
  chartLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 8,
  },
  chartValue: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  productRank: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(180, 212, 85, 0.15)',
  },
  rankText: {
    fontSize: 16,
    fontWeight: '700',
  },
  productInfo: {
    flex: 1,
    marginLeft: 16,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  productStats: {
    fontSize: 13,
  },
  productProgress: {
    width: 80,
    marginLeft: 12,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  peakHoursContainer: {
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  peakHourItem: {
    marginBottom: 20,
  },
  peakHourTime: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  peakHourBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  peakHourBarBg: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  peakHourBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  peakHourOrders: {
    fontSize: 13,
    fontWeight: '600',
    width: 30,
  },
});

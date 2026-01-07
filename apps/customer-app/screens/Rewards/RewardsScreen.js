import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { LoginModal } from '../../components/LoginModal';


const mockRewards = [
  {
    id: '1',
    title: 'Refer a Friend',
    description: 'Get ₹100 for each friend you refer',
    points: 100,
    icon: 'person-add-outline',
    color: '#00C853',
  },
  {
    id: '2',
    title: 'Complete 10 Orders',
    description: 'Unlock this badge and earn rewards',
    points: 500,
    icon: 'trophy-outline',
    color: '#FFC300',
  },
  {
    id: '3',
    title: 'Write Reviews',
    description: 'Get 50 points for each review',
    points: 50,
    icon: 'star-outline',
    color: '#9B59B6',
  },
  {
    id: '4',
    title: 'Share on Social',
    description: 'Earn 25 points by sharing',
    points: 25,
    icon: 'share-social-outline',
    color: '#2196F3',
  },
];

const mockHistory = [
  {
    id: '1',
    type: 'earned',
    points: 100,
    description: 'Referral bonus',
    date: '2024-01-15',
    time: '10:30 AM',
  },
  {
    id: '2',
    type: 'redeemed',
    points: 50,
    description: 'Coupon redemption',
    date: '2024-01-14',
    time: '02:15 PM',
  },
  {
    id: '3',
    type: 'earned',
    points: 25,
    description: 'Review bonus',
    date: '2024-01-13',
    time: '05:45 PM',
  },
];

export const RewardsScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [refreshing, setRefreshing] = useState(false);
  const [totalPoints] = useState(1250);
  const [showLoginModal, setShowLoginModal] = useState(false);

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <AppHeader title="My Rewards" onBack={() => navigation.goBack()} />
        <EmptyState
          icon="gift-outline"
          title="Earn Rewards"
          message="Login to start earning reward points, unlock exclusive deals, and get cashback on every order."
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

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="My Rewards" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Points Balance Card */}
        <View style={styles.section}>
          <LinearGradient
            colors={[colors.secondary, colors.secondary + 'DD']}
            style={styles.pointsCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.pointsHeader}>
              <Text style={styles.pointsLabel}>Total Rewards</Text>
              <Ionicons name="gift" size={24} color="#FFFFFF" />
            </View>
            <Text style={styles.pointsAmount}>{totalPoints.toLocaleString()} Points</Text>
            <Text style={styles.pointsSubtext}>Keep earning to unlock more rewards!            </Text>
          </LinearGradient>
        </View>

        {/* Available Rewards */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Earn Rewards</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
            Complete tasks to earn points
          </Text>

          {mockRewards.map((reward, index) => (
            <TouchableOpacity
              key={reward.id}
              activeOpacity={0.6}
              onPress={() => {
                // Navigate to reward detail or action
                alert(`${reward.title} - Coming soon!`);
              }}
              style={[styles.rewardCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.rewardIcon, { backgroundColor: reward.color + '20' }]}>
                <Ionicons name={reward.icon} size={24} color={reward.color} />
              </View>
              <View style={styles.rewardContent}>
                <Text style={[styles.rewardTitle, { color: colors.text }]}>{reward.title}</Text>
                <Text style={[styles.rewardDescription, { color: colors.textSecondary }]}>
                  {reward.description}
                </Text>
              </View>
              <View style={styles.rewardPoints}>
                <Text style={[styles.rewardPointsText, { color: reward.color }]}>
                  +{reward.points}
                </Text>
                <Text style={[styles.rewardPointsLabel, { color: colors.textSecondary }]}>pts</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Points History */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Points History</Text>
            <TouchableOpacity activeOpacity={0.6}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>View All</Text>
            </TouchableOpacity>
          </View>

          {mockHistory.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.6}
              style={[styles.historyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View
                style={[
                  styles.historyIcon,
                  {
                    backgroundColor:
                      item.type === 'earned' ? colors.success + '20' : colors.error + '20',
                  },
                ]}
              >
                <Ionicons
                  name={item.type === 'earned' ? 'add-circle' : 'remove-circle'}
                  size={24}
                  color={item.type === 'earned' ? colors.success : colors.error}
                />
              </View>
              <View style={styles.historyDetails}>
                <Text style={[styles.historyDescription, { color: colors.text }]}>
                  {item.description}
                </Text>
                <Text style={[styles.historyDate, { color: colors.textSecondary }]}>
                  {formatDate(item.date)} • {item.time}
                </Text>
              </View>
              <Text
                style={[
                  styles.historyPoints,
                  {
                    color: item.type === 'earned' ? colors.success : colors.error,
                  },
                ]}
              >
                {item.type === 'earned' ? '+' : '-'}
                {item.points}
              </Text>
            </TouchableOpacity>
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
    ...Platform.select({
      web: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      },
    }),
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  pointsCard: {
    borderRadius: 16,
    padding: 24,
    ...Platform.select({
      web: {
        boxShadow: '0 4px 12px rgba(255,195,0,0.2)',
      },
      default: {
        shadowColor: '#FFC300',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
      },
    }),
  },
  pointsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  pointsLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    letterSpacing: 0.2,
    opacity: 0.9,
  },
  pointsAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  pointsSubtext: {
    fontSize: 13,
    color: '#FFFFFF',
    opacity: 0.8,
    letterSpacing: 0.1,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  sectionSubtitle: {
    fontSize: 13,
    marginBottom: 16,
    letterSpacing: 0.1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  rewardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 12,
    gap: 16,
  },
  rewardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rewardContent: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  rewardDescription: {
    fontSize: 13,
    letterSpacing: 0.1,
  },
  rewardPoints: {
    alignItems: 'flex-end',
  },
  rewardPointsText: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  rewardPointsLabel: {
    fontSize: 11,
    marginTop: 2,
    letterSpacing: 0.1,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 12,
    gap: 12,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyDetails: {
    flex: 1,
  },
  historyDescription: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  historyDate: {
    fontSize: 12,
    letterSpacing: 0.1,
  },
  historyPoints: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});


import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppButton } from '../../components/AppButton';
import { AppCard } from '../../components/AppCard';
import { EmptyState } from '../../components/EmptyState';
import { LoginModal } from '../../components/LoginModal';

const referralStats = {
  totalReferrals: 12,
  successfulReferrals: 8,
  totalEarned: 800,
  pendingEarnings: 400,
};

const referralHistory = [
  { id: '1', name: 'Rahul Sharma', date: '2024-01-15', status: 'completed', reward: 100 },
  { id: '2', name: 'Priya Patel', date: '2024-01-14', status: 'completed', reward: 100 },
  { id: '3', name: 'Amit Kumar', date: '2024-01-13', status: 'pending', reward: 100 },
  { id: '4', name: 'Sneha Desai', date: '2024-01-12', status: 'completed', reward: 100 },
];

export const ReferScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { isAuthenticated, user } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const referralCode = user?.phone ? `QW${user.phone.slice(-4)}` : 'QW1234';

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
        <AppHeader title="Refer & Earn" onBack={() => navigation.goBack()} />
        <EmptyState
          icon="gift-outline"
          title="Start Earning Today"
          message="Login to get your unique referral code and earn ₹100 for each friend you refer!"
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

  const handleShare = async () => {
    const message = `Join QuickWear using my referral code ${referralCode} and get amazing discounts! 🎁\n\nDownload now: https://quickwear.app/refer/${referralCode}`;
    
    try {
      await Share.share({
        message: message,
        title: 'Refer QuickWear',
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share referral code');
    }
  };

  const handleCopyCode = () => {
    // In real app, copy to clipboard
    Alert.alert('Copied!', `Referral code ${referralCode} copied to clipboard`);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Refer & Earn" onBack={() => navigation.goBack()} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Section */}
        <LinearGradient
          colors={[colors.primary, colors.primary + 'DD']}
          style={styles.heroCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroContent}>
            <View style={styles.heroIcon}>
              <Ionicons name="gift" size={48} color="#FFFFFF" />
            </View>
            <Text style={styles.heroTitle}>Earn ₹100 Per Referral</Text>
            <Text style={styles.heroSubtitle}>
              Share your referral code and earn rewards when friends join!
            </Text>
          </View>
        </LinearGradient>

        {/* Referral Code Card */}
        <AppCard variant="elevated" padding="lg" style={styles.codeCard}>
          <Text style={[styles.codeLabel, { color: colors.textSecondary }]}>Your Referral Code</Text>
          <View style={styles.codeContainer}>
            <Text style={[styles.codeText, { color: colors.text }]}>{referralCode}</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleCopyCode}
              style={[styles.copyButton, { backgroundColor: colors.primary + '15' }]}
            >
              <Ionicons name="copy-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <AppButton
            title="Share Referral Code"
            onPress={handleShare}
            variant="primary"
            size="lg"
            fullWidth
            style={styles.shareButton}
            leftIcon={<Ionicons name="share-social-outline" size={20} color="#FFFFFF" />}
          />
        </AppCard>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <AppCard variant="elevated" padding="md" style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.text }]}>
              {referralStats.totalReferrals}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Referrals</Text>
          </AppCard>
          <AppCard variant="elevated" padding="md" style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.success }]}>
              ₹{referralStats.totalEarned}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Earned</Text>
          </AppCard>
        </View>

        {/* How It Works */}
        <AppCard variant="elevated" padding="lg" style={styles.howItWorksCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>How It Works</Text>
          <View style={styles.stepsContainer}>
            {[
              { step: '1', title: 'Share Your Code', desc: 'Share your unique referral code with friends' },
              { step: '2', title: 'Friend Joins', desc: 'Your friend signs up using your code' },
              { step: '3', title: 'Earn Rewards', desc: 'Get ₹100 when friend makes first order' },
            ].map((item, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={[styles.stepNumber, { backgroundColor: colors.primary + '20' }]}>
                  <Text style={[styles.stepNumberText, { color: colors.primary }]}>{item.step}</Text>
                </View>
                <View style={styles.stepContent}>
                  <Text style={[styles.stepTitle, { color: colors.text }]}>{item.title}</Text>
                  <Text style={[styles.stepDesc, { color: colors.textSecondary }]}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </AppCard>

        {/* Referral History */}
        <View style={styles.historySection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Referral History</Text>
          {referralHistory.map((referral) => (
            <AppCard key={referral.id} variant="elevated" padding="md" style={styles.historyItem}>
              <View style={styles.historyContent}>
                <View style={[styles.historyIcon, { backgroundColor: colors.primary + '15' }]}>
                  <Ionicons name="person" size={20} color={colors.primary} />
                </View>
                <View style={styles.historyDetails}>
                  <Text style={[styles.historyName, { color: colors.text }]}>{referral.name}</Text>
                  <Text style={[styles.historyDate, { color: colors.textSecondary }]}>
                    {formatDate(referral.date)}
                  </Text>
                </View>
                <View style={styles.historyReward}>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          referral.status === 'completed' ? colors.success + '20' : colors.warning + '20',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color:
                            referral.status === 'completed' ? colors.success : colors.warning,
                        },
                      ]}
                    >
                      {referral.status === 'completed' ? 'Completed' : 'Pending'}
                    </Text>
                  </View>
                  <Text style={[styles.rewardAmount, { color: colors.text }]}>
                    ₹{referral.reward}
                  </Text>
                </View>
              </View>
            </AppCard>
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
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  heroCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xxl,
    marginBottom: spacing.lg,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroIcon: {
    marginBottom: spacing.md,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: spacing.sm,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    lineHeight: 20,
  },
  codeCard: {
    marginBottom: spacing.lg,
  },
  codeLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: spacing.sm,
    letterSpacing: 0.1,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: '#F9FAFB',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  codeText: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 2,
    fontFamily: 'monospace',
  },
  copyButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  shareButton: {
    marginTop: spacing.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: spacing.xs,
    letterSpacing: 0.3,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  howItWorksCard: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.lg,
    letterSpacing: 0.2,
  },
  stepsContainer: {
    gap: spacing.lg,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: 18,
    fontWeight: '800',
  },
  stepContent: {
    flex: 1,
    marginTop: spacing.xs,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  stepDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  historySection: {
    marginTop: spacing.md,
  },
  historyItem: {
    marginBottom: spacing.sm,
  },
  historyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyDetails: {
    flex: 1,
  },
  historyName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  historyDate: {
    fontSize: 13,
  },
  historyReward: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  rewardAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
});


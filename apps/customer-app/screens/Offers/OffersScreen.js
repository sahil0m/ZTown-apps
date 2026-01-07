import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, RefreshControl, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { LoginModal } from '../../components/LoginModal';

const mockOffers = [
  {
    id: '1',
    title: 'Flat 50% OFF',
    subtitle: 'On orders above ₹500',
    code: 'SAVE50',
    discount: 50,
    type: 'percentage',
    validUntil: '2024-01-31',
    minOrder: 500,
    image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400',
  },
  {
    id: '2',
    title: '₹100 Cashback',
    subtitle: 'Use code FIRST100',
    code: 'FIRST100',
    discount: 100,
    type: 'fixed',
    validUntil: '2024-01-25',
    minOrder: 299,
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400',
  },
  {
    id: '3',
    title: 'Upto 70% OFF',
    subtitle: 'On fashion & footwear',
    code: 'FASHION70',
    discount: 70,
    type: 'percentage',
    validUntil: '2024-02-05',
    minOrder: 0,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
  },
  {
    id: '4',
    title: 'Free Delivery',
    subtitle: 'On orders above ₹199',
    code: 'FREEDEL',
    discount: 0,
    type: 'delivery',
    validUntil: '2024-02-10',
    minOrder: 199,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
];

export const OffersScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [refreshing, setRefreshing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(null);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const copyCode = (code) => {
    setCopiedCode(code);
    // In real app, copy to clipboard
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Offers & Coupons" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        {/* Active Offers */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Offers</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
            Tap to copy coupon code
          </Text>

          {mockOffers.map((offer, index) => (
            <TouchableOpacity
              key={offer.id}
              activeOpacity={0.8}
              onPress={() => copyCode(offer.code)}
              style={styles.offerCard}
            >
              <LinearGradient
                colors={[colors.primary, colors.primary + 'DD']}
                style={styles.offerGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.offerContent}>
                  <View style={styles.offerLeft}>
                    <Text style={styles.offerTitle}>{offer.title}</Text>
                    <Text style={styles.offerSubtitle}>{offer.subtitle}</Text>
                    {offer.minOrder > 0 && (
                      <Text style={styles.offerMinOrder}>Min. order: ₹{offer.minOrder}</Text>
                    )}
                    <Text style={styles.offerValid}>Valid until {formatDate(offer.validUntil)}</Text>
                  </View>
                  <View style={styles.offerRight}>
                    <View style={styles.codeContainer}>
                      <Text style={styles.codeText}>{offer.code}</Text>
                      <Ionicons name="copy-outline" size={20} color="#FFFFFF" />
                    </View>
                    {copiedCode === offer.code && (
                      <View style={styles.copiedBadge}>
                        <Text style={styles.copiedText}>Copied!</Text>
                      </View>
                    )}
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* How to Use */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>How to Use</Text>
          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.infoStep}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.text }]}>
                Copy the coupon code by tapping on the offer
              </Text>
            </View>
            <View style={styles.infoStep}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.text }]}>
                Add items to cart and proceed to checkout
              </Text>
            </View>
            <View style={styles.infoStep}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.text }]}>
                Paste the code in the coupon field and apply
              </Text>
            </View>
          </View>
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
  offerCard: {
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    ...Platform.select({
      web: {
        boxShadow: '0 4px 12px rgba(0,200,83,0.2)',
      },
      default: {
        shadowColor: '#00C853',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
      },
    }),
  },
  offerGradient: {
    padding: 20,
  },
  offerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  offerLeft: {
    flex: 1,
  },
  offerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  offerSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
    letterSpacing: 0.1,
  },
  offerMinOrder: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
    marginBottom: 4,
    letterSpacing: 0.1,
  },
  offerValid: {
    fontSize: 11,
    color: '#FFFFFF',
    opacity: 0.7,
    letterSpacing: 0.1,
  },
  offerRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  codeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  copiedBadge: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  copiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00C853',
    letterSpacing: 0.2,
  },
  infoCard: {
    padding: 20,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  infoStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    gap: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
});


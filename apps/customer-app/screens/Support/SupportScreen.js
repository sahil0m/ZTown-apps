import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppCard } from '../../components/AppCard';
import { AppButton } from '../../components/AppButton';

const faqCategories = [
  {
    category: 'Orders & Delivery',
    icon: 'bag-outline',
    faqs: [
      {
        question: 'How do I track my order?',
        answer: 'You can track your order from the Orders section in your profile. You\'ll receive real-time updates on your order status.',
      },
      {
        question: 'What is the delivery time?',
        answer: 'We offer 30-minute delivery for most items. Delivery time may vary based on your location and order size.',
      },
      {
        question: 'Can I cancel my order?',
        answer: 'Yes, you can cancel your order within 5 minutes of placing it. After that, please contact support.',
      },
    ],
  },
  {
    category: 'Returns & Refunds',
    icon: 'return-down-back-outline',
    faqs: [
      {
        question: 'What is the return policy?',
        answer: 'We offer a 7-day return policy. Items must be unused and in original packaging. For Try-Then-Buy orders, returns are accepted within 24 hours.',
      },
      {
        question: 'How long does refund take?',
        answer: 'Refunds are processed within 5-7 business days after we receive the returned item.',
      },
      {
        question: 'Is return pickup free?',
        answer: 'Yes, we provide free return pickup service for all returns.',
      },
    ],
  },
  {
    category: 'Payments & Wallet',
    icon: 'wallet-outline',
    faqs: [
      {
        question: 'What payment methods are accepted?',
        answer: 'We accept Cash on Delivery, UPI, Credit/Debit Cards, and Wallet payments.',
      },
      {
        question: 'How do I add money to wallet?',
        answer: 'Go to Wallet section, tap "Add Money" and choose your payment method. Minimum amount is ₹100.',
      },
      {
        question: 'Is wallet balance refundable?',
        answer: 'Wallet balance can be used for purchases or refunded to your bank account. Processing time is 3-5 business days.',
      },
    ],
  },
  {
    category: 'Account & Profile',
    icon: 'person-outline',
    faqs: [
      {
        question: 'How do I update my profile?',
        answer: 'Go to Profile section, tap on your name or profile picture to edit your details.',
      },
      {
        question: 'How do I change my phone number?',
        answer: 'Contact support to change your registered phone number. Verification will be required.',
      },
      {
        question: 'How do I delete my account?',
        answer: 'Contact support to delete your account. All data will be permanently removed within 30 days.',
      },
    ],
  },
];

const supportOptions = [
  {
    icon: 'call-outline',
    title: 'Call Support',
    subtitle: '+91 1800-XXX-XXXX',
    action: 'call',
    color: lightColors.primary,
  },
  {
    icon: 'mail-outline',
    title: 'Email Support',
    subtitle: 'support@quickwear.com',
    action: 'email',
    color: '#2196F3',
  },
  {
    icon: 'chatbubble-outline',
    title: 'Live Chat',
    subtitle: 'Available 24/7',
    action: 'chat',
    color: '#4CAF50',
  },
];

export const SupportScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [message, setMessage] = useState('');

  const handleSupportAction = (action) => {
    switch (action) {
      case 'call':
        Linking.openURL('tel:+9118000000000');
        break;
      case 'email':
        Linking.openURL('mailto:support@quickwear.com');
        break;
      case 'chat':
        Alert.alert('Live Chat', 'Live chat feature coming soon!');
        break;
      default:
        break;
    }
  };

  const handleSubmitQuery = () => {
    if (!message.trim()) {
      Alert.alert('Error', 'Please enter your query');
      return;
    }
    Alert.alert('Query Submitted', 'We\'ll get back to you within 24 hours!');
    setMessage('');
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Support & FAQs" onBack={() => navigation.goBack()} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Contact Support Options */}
        <View style={styles.supportSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Contact Support</Text>
          <View style={styles.supportOptions}>
            {supportOptions.map((option, index) => (
              <AppCard
                key={index}
                variant="elevated"
                padding="md"
                onPress={() => handleSupportAction(option.action)}
                style={styles.supportOption}
              >
                <View style={[styles.supportIcon, { backgroundColor: option.color + '15' }]}>
                  <Ionicons name={option.icon} size={24} color={option.color} />
                </View>
                <View style={styles.supportText}>
                  <Text style={[styles.supportTitle, { color: colors.text }]}>{option.title}</Text>
                  <Text style={[styles.supportSubtitle, { color: colors.textSecondary }]}>
                    {option.subtitle}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </AppCard>
            ))}
          </View>
        </View>

        {/* Submit Query */}
        <AppCard variant="elevated" padding="lg" style={styles.queryCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Submit a Query</Text>
          <TextInput
            style={[
              styles.queryInput,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            placeholder="Describe your issue or question..."
            placeholderTextColor={colors.textSecondary}
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <AppButton
            title="Submit Query"
            onPress={handleSubmitQuery}
            variant="primary"
            size="md"
            fullWidth
            style={styles.submitButton}
          />
        </AppCard>

        {/* FAQs */}
        <View style={styles.faqSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Frequently Asked Questions</Text>
          {faqCategories.map((category, categoryIndex) => (
            <View key={categoryIndex} style={styles.categorySection}>
              <View style={styles.categoryHeader}>
                <View style={[styles.categoryIcon, { backgroundColor: colors.primary + '15' }]}>
                  <Ionicons name={category.icon} size={20} color={colors.primary} />
                </View>
                <Text style={[styles.categoryTitle, { color: colors.text }]}>
                  {category.category}
                </Text>
              </View>
              {category.faqs.map((faq, faqIndex) => {
                const globalIndex = `${categoryIndex}-${faqIndex}`;
                const isExpanded = expandedFaq === globalIndex;
                return (
                  <AppCard
                    key={faqIndex}
                    variant="elevated"
                    padding="md"
                    onPress={() => toggleFaq(globalIndex)}
                    style={styles.faqItem}
                  >
                    <View style={styles.faqHeader}>
                      <Text style={[styles.faqQuestion, { color: colors.text }]}>
                        {faq.question}
                      </Text>
                      <Ionicons
                        name={isExpanded ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color={colors.textSecondary}
                      />
                    </View>
                    {isExpanded && (
                      <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
                        {faq.answer}
                      </Text>
                    )}
                  </AppCard>
                );
              })}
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
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: spacing.lg,
    letterSpacing: 0.2,
  },
  supportSection: {
    marginBottom: spacing.xl,
  },
  supportOptions: {
    gap: spacing.md,
  },
  supportOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  supportIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  supportText: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  supportSubtitle: {
    fontSize: 13,
  },
  queryCard: {
    marginBottom: spacing.xl,
  },
  queryInput: {
    minHeight: 100,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    fontSize: 15,
    marginBottom: spacing.md,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: spacing.sm,
  },
  faqSection: {
    marginTop: spacing.md,
  },
  categorySection: {
    marginBottom: spacing.xl,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  faqItem: {
    marginBottom: spacing.sm,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },
  faqAnswer: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E7EB',
  },
});


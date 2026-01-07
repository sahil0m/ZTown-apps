import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Platform, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';

const faqs = [
  {
    id: 1,
    question: 'How do I accept an order?',
    answer: 'When you receive a new order notification, tap on it to view order details. Then tap "Accept Order" to accept it. Once accepted, navigate to the pickup location.',
  },
  {
    id: 2,
    question: 'How do I update order status?',
    answer: 'After picking up the order from the shop, tap "Mark as Picked". When you deliver it to the customer, tap "Mark as Delivered".',
  },
  {
    id: 3,
    question: 'What if I cannot deliver an order?',
    answer: 'If you cannot deliver an order, you can reject it when it\'s pending. For accepted orders, contact support for assistance.',
  },
  {
    id: 4,
    question: 'When will I receive my earnings?',
    answer: 'Your delivery fees are credited to your account immediately after marking an order as delivered. You can withdraw your earnings anytime from the Earnings screen.',
  },
  {
    id: 5,
    question: 'How do I update my bank details?',
    answer: 'Go to Profile screen, scroll to Bank Details section, tap the edit icon, enter your details and save.',
  },
  {
    id: 6,
    question: 'What should I do if the customer is not available?',
    answer: 'Try calling the customer using the "Call Customer" button. If still unavailable, contact support for guidance.',
  },
];

export const SupportScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  const handleCallSupport = () => {
    Alert.alert(
      'Call Support',
      'Call QuickWear support team?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call',
          onPress: () => {
            Linking.openURL('tel:+911800123456');
          },
        },
      ]
    );
  };

  const handleSubmitFeedback = () => {
    if (!feedback.trim()) {
      Alert.alert('Error', 'Please enter your feedback');
      return;
    }
    Alert.alert('Thank You', 'Your feedback has been submitted successfully!');
    setFeedback('');
    setShowFeedbackForm(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Support & Help</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={handleCallSupport}
            style={[styles.quickActionButton, { backgroundColor: colors.primary + '20', borderColor: colors.primary }]}
          >
            <Ionicons name="call-outline" size={32} color={colors.primary} />
            <Text style={[styles.quickActionText, { color: colors.primary }]}>Call Support</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => setShowFeedbackForm(!showFeedbackForm)}
            style={[styles.quickActionButton, { backgroundColor: colors.info + '20', borderColor: colors.info }]}
          >
            <Ionicons name="chatbubble-outline" size={32} color={colors.info} />
            <Text style={[styles.quickActionText, { color: colors.info }]}>Feedback</Text>
          </TouchableOpacity>
        </View>

        {/* Feedback Form */}
        {showFeedbackForm && (
          <View style={[styles.feedbackCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Send Feedback</Text>
            <TextInput
              style={[
                styles.feedbackInput,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Enter your feedback or issue..."
              placeholderTextColor={colors.textSecondary}
              value={feedback}
              onChangeText={setFeedback}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
            />
            <View style={styles.feedbackActions}>
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  setShowFeedbackForm(false);
                  setFeedback('');
                }}
                style={[styles.feedbackButton, styles.cancelButton, { borderColor: colors.border }]}
              >
                <Text style={[styles.feedbackButtonText, { color: colors.text }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleSubmitFeedback}
                style={[styles.feedbackButton, styles.submitButton]}
              >
                <LinearGradient
                  colors={[colors.primary, colors.primary + 'DD']}
                  style={styles.gradientButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.gradientButtonText}>Submit</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* FAQs */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Frequently Asked Questions</Text>
          {faqs.map((faq) => (
            <View
              key={faq.id}
              style={[styles.faqCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                style={styles.faqHeader}
              >
                <Text style={[styles.faqQuestion, { color: colors.text }]}>{faq.question}</Text>
                <Ionicons
                  name={expandedFAQ === faq.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
              {expandedFAQ === faq.id && (
                <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
                  {faq.answer}
                </Text>
              )}
            </View>
          ))}
        </View>

        {/* Contact Info */}
        <View style={[styles.contactCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Contact Information</Text>
          <View style={styles.contactItem}>
            <Ionicons name="call-outline" size={20} color={colors.primary} />
            <View style={styles.contactContent}>
              <Text style={[styles.contactLabel, { color: colors.textSecondary }]}>Support Phone</Text>
              <TouchableOpacity onPress={() => Linking.openURL('tel:+911800123456')}>
                <Text style={[styles.contactValue, { color: colors.primary }]}>+91 1800 123 456</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="mail-outline" size={20} color={colors.primary} />
            <View style={styles.contactContent}>
              <Text style={[styles.contactLabel, { color: colors.textSecondary }]}>Support Email</Text>
              <Text style={[styles.contactValue, { color: colors.text }]}>support@quickwear.com</Text>
            </View>
          </View>
          <View style={styles.contactItem}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <View style={styles.contactContent}>
              <Text style={[styles.contactLabel, { color: colors.textSecondary }]}>Support Hours</Text>
              <Text style={[styles.contactValue, { color: colors.text }]}>24/7 Available</Text>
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
    paddingBottom: 32,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  quickActionButton: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 2,
    padding: 20,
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
  quickActionText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    letterSpacing: 0.2,
  },
  feedbackCard: {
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
  feedbackInput: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    height: 120,
    marginBottom: 16,
    fontSize: 15,
    letterSpacing: 0.1,
    lineHeight: 22,
  },
  feedbackActions: {
    flexDirection: 'row',
    gap: 12,
  },
  feedbackButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  submitButton: {
    overflow: 'hidden',
  },
  gradientButton: {
    flex: 1,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackButtonText: {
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
  section: {
    marginBottom: 32,
  },
  faqCard: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 12,
    overflow: 'hidden',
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
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    marginRight: 12,
    letterSpacing: 0.1,
    lineHeight: 22,
  },
  faqAnswer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    fontSize: 14,
    lineHeight: 22,
    letterSpacing: 0.1,
  },
  contactCard: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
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
  contactItem: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  contactContent: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
});



import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform } from 'react-native';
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
import { InputField } from '../../components/InputField';
import { showToast } from '../../components/Toast';

const quickAmounts = [100, 250, 500, 1000, 2000, 5000];

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: 'phone-portrait-outline', color: '#00C853' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'card-outline', color: '#2196F3' },
  { id: 'netbanking', name: 'Net Banking', icon: 'business-outline', color: '#9C27B0' },
];

export const AddMoneyScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [amount, setAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [loading, setLoading] = useState(false);

  const handleQuickAmount = (value) => {
    setAmount(value.toString());
  };

  const handleSubmit = () => {
    const amountValue = parseFloat(amount);
    
    if (!amount || amountValue <= 0) {
      showToast('Please enter a valid amount', 'error');
      return;
    }

    if (amountValue < 100) {
      showToast('Minimum amount is ₹100', 'error');
      return;
    }

    if (amountValue > 50000) {
      showToast('Maximum amount is ₹50,000', 'error');
      return;
    }

    setLoading(true);

    // Mock payment processing
    setTimeout(() => {
      setLoading(false);
      showToast(`₹${amountValue} added to wallet successfully!`, 'success');
      setTimeout(() => {
        navigation.goBack();
      }, 1500);
    }, 2000);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Add Money" onBack={() => navigation.goBack()} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Amount Input */}
        <AppCard variant="elevated" padding="lg" style={styles.amountCard}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Enter Amount</Text>
          <View style={styles.amountInputContainer}>
            <Text style={[styles.currencySymbol, { color: colors.text }]}>₹</Text>
            <InputField
              placeholder="0"
              value={amount}
              onChangeText={(text) => {
                const cleaned = text.replace(/[^0-9.]/g, '');
                setAmount(cleaned);
              }}
              keyboardType="decimal-pad"
              style={styles.amountInput}
              containerStyle={styles.amountInputWrapper}
            />
          </View>
          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            Min: ₹100 • Max: ₹50,000
          </Text>
        </AppCard>

        {/* Quick Amounts */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Add</Text>
          <View style={styles.quickAmounts}>
            {quickAmounts.map((value) => (
              <TouchableOpacity
                key={value}
                activeOpacity={0.7}
                onPress={() => handleQuickAmount(value)}
                style={[
                  styles.quickAmountButton,
                  {
                    backgroundColor: amount === value.toString() ? colors.primary + '20' : colors.surface,
                    borderColor: amount === value.toString() ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.quickAmountText,
                    {
                      color: amount === value.toString() ? colors.primary : colors.text,
                      fontWeight: amount === value.toString() ? '700' : '600',
                    },
                  ]}
                >
                  ₹{value}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          {paymentMethods.map((method) => (
            <AppCard
              key={method.id}
              variant="elevated"
              padding="md"
              onPress={() => setSelectedPayment(method.id)}
              style={[
                styles.paymentMethod,
                {
                  backgroundColor: selectedPayment === method.id ? method.color + '10' : colors.surface,
                  borderColor: selectedPayment === method.id ? method.color : colors.border,
                  borderWidth: selectedPayment === method.id ? 2 : 1,
                },
              ]}
            >
              <View style={[styles.paymentIcon, { backgroundColor: method.color + '20' }]}>
                <Ionicons name={method.icon} size={24} color={method.color} />
              </View>
              <Text style={[styles.paymentName, { color: colors.text }]}>{method.name}</Text>
              {selectedPayment === method.id && (
                <Ionicons name="checkmark-circle" size={24} color={method.color} />
              )}
            </AppCard>
          ))}
        </View>

        {/* Summary */}
        {amount && parseFloat(amount) > 0 && (
          <AppCard variant="elevated" padding="lg" style={styles.summaryCard}>
            <Text style={[styles.summaryTitle, { color: colors.text }]}>Transaction Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Amount</Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                ₹{parseFloat(amount).toLocaleString()}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Processing Fee</Text>
              <Text style={[styles.summaryValue, { color: colors.success }]}>FREE</Text>
            </View>
            <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
            <View style={styles.summaryRow}>
              <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
              <Text style={[styles.totalValue, { color: colors.text }]}>
                ₹{parseFloat(amount).toLocaleString()}
              </Text>
            </View>
          </AppCard>
        )}
      </ScrollView>

      {/* Footer Button */}
      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <AppButton
          title="Continue to Pay"
          onPress={handleSubmit}
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          disabled={!amount || parseFloat(amount) < 100 || loading}
          style={styles.payButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 120,
  },
  amountCard: {
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.sm,
    letterSpacing: 0.1,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: '800',
    marginRight: spacing.sm,
    letterSpacing: 0.3,
  },
  amountInput: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  amountInputWrapper: {
    flex: 1,
    marginBottom: 0,
  },
  hint: {
    fontSize: 12,
    fontWeight: '500',
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.md,
    letterSpacing: 0.2,
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  quickAmountButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    minWidth: 80,
  },
  quickAmountText: {
    fontSize: 15,
    letterSpacing: 0.2,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  paymentIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  paymentName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  summaryCard: {
    marginTop: spacing.md,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.md,
    letterSpacing: 0.2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
  },
  summaryDivider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: spacing.md,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      web: {
        boxShadow: '0 -4px 12px rgba(0,0,0,0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 8,
      },
    }),
  },
  payButton: {
    marginTop: 0,
  },
});


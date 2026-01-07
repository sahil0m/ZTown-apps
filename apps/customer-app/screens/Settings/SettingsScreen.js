import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { AppCard } from '../../components/AppCard';
import { ThemeSwitch } from '../../components/ThemeSwitch';

const settingsSections = [
  {
    title: 'Account',
    items: [
      { icon: 'person-outline', label: 'Edit Profile', action: 'editProfile' },
      { icon: 'key-outline', label: 'Change Password', action: 'changePassword' },
      { icon: 'card-outline', label: 'Payment Methods', action: 'paymentMethods' },
      { icon: 'location-outline', label: 'Saved Addresses', action: 'addresses' },
    ],
  },
  {
    title: 'Notifications',
    items: [
      { icon: 'notifications-outline', label: 'Push Notifications', action: 'pushNotifications', toggle: true },
      { icon: 'mail-outline', label: 'Email Notifications', action: 'emailNotifications', toggle: true },
      { icon: 'chatbubbles-outline', label: 'SMS Notifications', action: 'smsNotifications', toggle: true },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { icon: 'language-outline', label: 'Language', action: 'language', value: 'English' },
      { icon: 'map-outline', label: 'Default Location', action: 'defaultLocation', value: 'Mumbai' },
      { icon: 'time-outline', label: 'Delivery Preferences', action: 'deliveryPreferences' },
    ],
  },
  {
    title: 'Privacy & Security',
    items: [
      { icon: 'lock-closed-outline', label: 'Privacy Policy', action: 'privacyPolicy' },
      { icon: 'shield-checkmark-outline', label: 'Terms of Service', action: 'termsOfService' },
      { icon: 'document-text-outline', label: 'Data & Privacy', action: 'dataPrivacy' },
    ],
  },
  {
    title: 'Support',
    items: [
      { icon: 'help-circle-outline', label: 'Help Center', action: 'helpCenter' },
      { icon: 'chatbubble-outline', label: 'Contact Support', action: 'contactSupport' },
      { icon: 'bug-outline', label: 'Report Issue', action: 'reportIssue' },
    ],
  },
  {
    title: 'About',
    items: [
      { icon: 'information-circle-outline', label: 'App Version', action: 'appVersion', value: '1.0.0' },
      { icon: 'star-outline', label: 'Rate App', action: 'rateApp' },
      { icon: 'share-outline', label: 'Share App', action: 'shareApp' },
    ],
  },
];

export const SettingsScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { user } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  const handleAction = (action) => {
    switch (action) {
      case 'editProfile':
        Alert.alert('Edit Profile', 'Profile editing feature coming soon!');
        break;
      case 'changePassword':
        Alert.alert('Change Password', 'Password change feature coming soon!');
        break;
      case 'paymentMethods':
        Alert.alert('Payment Methods', 'Payment methods management coming soon!');
        break;
      case 'addresses':
        navigation.navigate('AddressSelect');
        break;
      case 'language':
        Alert.alert('Language', 'Language selection coming soon!');
        break;
      case 'defaultLocation':
        Alert.alert('Default Location', 'Location selection coming soon!');
        break;
      case 'deliveryPreferences':
        Alert.alert('Delivery Preferences', 'Delivery preferences coming soon!');
        break;
      case 'privacyPolicy':
        Alert.alert('Privacy Policy', 'Privacy Policy content coming soon!');
        break;
      case 'termsOfService':
        Alert.alert('Terms of Service', 'Terms of Service content coming soon!');
        break;
      case 'dataPrivacy':
        Alert.alert('Data & Privacy', 'Data & Privacy settings coming soon!');
        break;
      case 'helpCenter':
        navigation.navigate('Support');
        break;
      case 'contactSupport':
        Alert.alert('Contact Support', 'Support contact: support@quickwear.com\nPhone: +91 1800-XXX-XXXX');
        break;
      case 'reportIssue':
        Alert.alert('Report Issue', 'Issue reporting feature coming soon!');
        break;
      case 'appVersion':
        Alert.alert('App Version', 'QuickWear v1.0.0\nBuild: 2024.01.15');
        break;
      case 'rateApp':
        Alert.alert('Rate App', 'Thank you for using QuickWear! App rating coming soon.');
        break;
      case 'shareApp':
        Alert.alert('Share App', 'Share QuickWear with your friends! Sharing feature coming soon.');
        break;
      default:
        break;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Settings" onBack={() => navigation.goBack()} />

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
              {section.title}
            </Text>
            {section.items.map((item, itemIndex) => (
              <AppCard
                key={itemIndex}
                variant="elevated"
                padding="md"
                onPress={item.toggle ? undefined : () => handleAction(item.action)}
                style={styles.settingItem}
              >
                <View style={styles.settingItemContent}>
                  <View style={[styles.settingIcon, { backgroundColor: colors.primary + '15' }]}>
                    <Ionicons name={item.icon} size={22} color={colors.primary} />
                  </View>
                  <View style={styles.settingTextContainer}>
                    <Text style={[styles.settingLabel, { color: colors.text }]}>
                      {item.label}
                    </Text>
                    {item.value && (
                      <Text style={[styles.settingValue, { color: colors.textSecondary }]}>
                        {item.value}
                      </Text>
                    )}
                  </View>
                  {item.toggle ? (
                    <Switch
                      value={
                        item.action === 'pushNotifications' ? pushNotifications :
                        item.action === 'emailNotifications' ? emailNotifications :
                        smsNotifications
                      }
                      onValueChange={(value) => {
                        if (item.action === 'pushNotifications') setPushNotifications(value);
                        else if (item.action === 'emailNotifications') setEmailNotifications(value);
                        else setSmsNotifications(value);
                      }}
                      trackColor={{ false: colors.border, true: colors.primary + '80' }}
                      thumbColor={colors.primary}
                    />
                  ) : (
                    <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                  )}
                </View>
              </AppCard>
            ))}
          </View>
        ))}

        <View style={styles.themeSection}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Appearance</Text>
          <ThemeSwitch />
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
    marginLeft: spacing.xs,
  },
  settingItem: {
    marginBottom: spacing.sm,
  },
  settingItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  settingValue: {
    fontSize: 13,
    marginTop: spacing.xs,
    fontWeight: '400',
  },
  themeSection: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
});


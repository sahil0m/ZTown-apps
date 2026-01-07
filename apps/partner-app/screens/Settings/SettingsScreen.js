import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { shopInfo } from '../../data/mockData';

export const SettingsScreen = ({ navigation }) => {
  const { isDark, toggleTheme } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  
  const [shopName, setShopName] = useState(shopInfo.name);
  const [phone, setPhone] = useState(shopInfo.phone);
  const [email, setEmail] = useState(shopInfo.email);
  const [address, setAddress] = useState(shopInfo.address);
  const [minOrder, setMinOrder] = useState(shopInfo.minimumOrder.toString());
  const [deliveryRadius, setDeliveryRadius] = useState(shopInfo.deliveryRadius.toString());
  const [notifications, setNotifications] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);

  const handleSave = () => {
    Alert.alert('Success', 'Settings saved successfully!');
  };

  const SettingSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>{title}</Text>
      {children}
    </View>
  );

  const SettingCard = ({ children }) => (
    <View style={[styles.settingCard, { backgroundColor: colors.surface }]}>
      {children}
    </View>
  );

  const SettingRow = ({ icon, label, value, onPress, showArrow = true }) => (
    <TouchableOpacity 
      style={styles.settingRow} 
      onPress={onPress}
      activeOpacity={0.92}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, { backgroundColor: brandColors.primary + '12' }]}>
          <Ionicons name={icon} size={20} color={brandColors.primary} />
        </View>
        <View style={styles.settingTextContainer}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
          {value && (
            <Text style={[styles.settingValue, { color: colors.textSecondary }]}>{value}</Text>
          )}
        </View>
      </View>
      {showArrow && (
        <Ionicons name="arrow-forward-ios" size={14} color={colors.textTertiary} />
      )}
    </TouchableOpacity>
  );

  const SettingToggle = ({ icon, label, description, value, onValueChange }) => (
    <View style={styles.settingRow}>
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, { backgroundColor: brandColors.primary + '12' }]}>
          <Ionicons name={icon} size={20} color={brandColors.primary} />
        </View>
        <View style={styles.settingTextContainer}>
          <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
          {description && (
            <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
              {description}
            </Text>
          )}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: brandColors.primary + '50' }}
        thumbColor={value ? brandColors.primary : colors.textSecondary}
      />
    </View>
  );

  const InputField = ({ label, value, onChangeText, placeholder, keyboardType = 'default' }) => (
    <View style={styles.inputContainer}>
      <Text style={[styles.inputLabel, { color: colors.text }]}>{label}</Text>
      <TextInput
        style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        keyboardType={keyboardType}
      />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Shop Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Shop Information */}
        <SettingSection title="SHOP INFORMATION">
          <SettingCard>
            <InputField
              label="Shop Name"
              value={shopName}
              onChangeText={setShopName}
              placeholder="Enter shop name"
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <InputField
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+91 XXXXX XXXXX"
              keyboardType="phone-pad"
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <InputField
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="shop@example.com"
              keyboardType="email-address"
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <InputField
              label="Address"
              value={address}
              onChangeText={setAddress}
              placeholder="Enter shop address"
            />
          </SettingCard>
        </SettingSection>

        {/* Business Settings */}
        <SettingSection title="BUSINESS SETTINGS">
          <SettingCard>
            <InputField
              label="Minimum Order Value (₹)"
              value={minOrder}
              onChangeText={setMinOrder}
              placeholder="299"
              keyboardType="numeric"
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <InputField
              label="Delivery Radius (km)"
              value={deliveryRadius}
              onChangeText={setDeliveryRadius}
              placeholder="5"
              keyboardType="numeric"
            />
          </SettingCard>
        </SettingSection>

        {/* Operating Hours */}
        <SettingSection title="OPERATING HOURS">
          <SettingCard>
            <SettingRow
              icon="time"
              label="Opening Time"
              value={shopInfo.openingTime}
              onPress={() => Alert.alert('Coming Soon', 'Time picker will be available soon')}
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <SettingRow
              icon="time"
              label="Closing Time"
              value={shopInfo.closingTime}
              onPress={() => Alert.alert('Coming Soon', 'Time picker will be available soon')}
            />
          </SettingCard>
        </SettingSection>

        {/* Notifications */}
        <SettingSection title="NOTIFICATIONS">
          <SettingCard>
            <SettingToggle
              icon="notifications"
              label="Push Notifications"
              description="Receive notifications on your device"
              value={notifications}
              onValueChange={setNotifications}
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <SettingToggle
              icon="alert-circle"
              label="Order Alerts"
              description="Get notified for new orders"
              value={orderAlerts}
              onValueChange={setOrderAlerts}
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <SettingToggle
              icon="mail"
              label="Email Notifications"
              description="Receive updates via email"
              value={emailNotifications}
              onValueChange={setEmailNotifications}
            />
          </SettingCard>
        </SettingSection>

        {/* Appearance */}
        <SettingSection title="APPEARANCE">
          <SettingCard>
            <SettingToggle
              icon="moon"
              label="Dark Mode"
              description="Switch to dark theme"
              value={isDark}
              onValueChange={toggleTheme}
            />
          </SettingCard>
        </SettingSection>

        {/* Account Actions */}
        <SettingSection title="ACCOUNT">
          <SettingCard>
            <SettingRow
              icon="lock-closed"
              label="Change Password"
              onPress={() => Alert.alert('Coming Soon', 'Password change will be available soon')}
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <SettingRow
              icon="document-text"
              label="Terms & Conditions"
              onPress={() => Alert.alert('Terms & Conditions', 'Terms content will be displayed here')}
            />
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
            <SettingRow
              icon="shield-checkmark"
              label="Privacy Policy"
              onPress={() => Alert.alert('Privacy Policy', 'Privacy policy content will be displayed here')}
            />
          </SettingCard>
        </SettingSection>

        {/* Danger Zone */}
        <SettingSection title="DANGER ZONE">
          <TouchableOpacity
            style={[styles.dangerButton, { backgroundColor: colors.error + '12' }]}
            onPress={() => Alert.alert(
              'Delete Account',
              'Are you sure you want to delete your account? This action cannot be undone.',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive' }
              ]
            )}
            activeOpacity={0.85}
          >
            <Ionicons name="trash" size={20} color={colors.error} />
            <Text style={[styles.dangerButtonText, { color: colors.error }]}>
              Delete Account
            </Text>
          </TouchableOpacity>
        </SettingSection>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: colors.textTertiary }]}>
            Version 1.0.0
          </Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[brandColors.gradientStart, brandColors.primary]}
            style={styles.saveButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 12,
    marginLeft: 4,
    letterSpacing: 1.2,
  },
  settingCard: {
    borderRadius: 22,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
    letterSpacing: -0.1,
  },
  settingValue: {
    fontSize: 13,
    marginTop: 2,
    letterSpacing: 0.1,
  },
  settingDescription: {
    fontSize: 12,
    marginTop: 2,
    letterSpacing: 0.1,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  inputContainer: {
    padding: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    letterSpacing: 0.1,
  },
  input: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
    letterSpacing: 0.1,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 18,
    gap: 10,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  versionText: {
    fontSize: 12,
    letterSpacing: 0.3,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  saveButton: {
    borderRadius: 18,
    overflow: 'hidden',
  },
  saveButtonGradient: {
    flexDirection: 'row',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

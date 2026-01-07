import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { PrimaryButton } from '../../components/PrimaryButton';
import { ThemeSwitch } from '../../components/ThemeSwitch';
import { LoginModal } from '../../components/LoginModal';
import { showToast } from '../../components/Toast';
import { ConfirmModal } from '../../components/ConfirmModal';

const menuItems = [
  { icon: 'bag-outline', label: 'My Orders', screen: 'Orders', color: lightColors.primary, requiresAuth: true },
  { icon: 'heart-outline', label: 'Wishlist', screen: 'Wishlist', color: '#FF6B9D', requiresAuth: true },
  { icon: 'return-down-back-outline', label: 'Returns', screen: 'Returns', color: '#4A90E2', requiresAuth: true },
  { icon: 'wallet-outline', label: 'Wallet', screen: 'Wallet', color: '#F5A623', requiresAuth: true },
  { icon: 'gift-outline', label: 'Refer & Earn', screen: 'Refer', color: '#9B59B6', requiresAuth: true },
  { icon: 'help-circle-outline', label: 'Support & FAQs', screen: 'Support', color: '#E74C3C', requiresAuth: false },
  { icon: 'settings-outline', label: 'Settings', screen: 'Settings', color: '#34495E', requiresAuth: false },
];

export const ProfileScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { user, logout, isAuthenticated } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleMenuPress = (item) => {
    if (item.requiresAuth && !isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    navigation.navigate(item.screen);
  };

  const renderGuestProfile = () => (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.guestHeader}>
        <View style={[styles.guestAvatar, { backgroundColor: colors.surfaceSecondary }]}>
          <Ionicons name="person" size={40} color={colors.textSecondary} />
        </View>
        <Text style={[styles.guestTitle, { color: colors.textPrimary }]}>
          Welcome to QuickWear
        </Text>
        <Text style={[styles.guestSubtitle, { color: colors.textSecondary }]}>
          Log in to view your orders, wishlist and more
        </Text>
        <PrimaryButton
          title="Login / Sign Up"
          onPress={() => setShowLoginModal(true)}
          style={styles.guestLoginButton}
        />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
        General
      </Text>
      <View style={[styles.listContainer, { backgroundColor: colors.surface }]}>
        {menuItems.filter(i => !i.requiresAuth).map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleMenuPress(item)}
            style={[styles.listRow, { borderBottomColor: colors.border }]}
          >
            <View style={[styles.listIcon, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon} size={20} color={item.color} />
            </View>
            <Text style={[styles.listText, { color: colors.textPrimary }]}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>
      <ThemeSwitch />
    </ScrollView>
  );

  const renderUserProfile = () => (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={[styles.userHeader, { backgroundColor: colors.surface }]}>
        <View style={styles.userInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.userName, { color: colors.textPrimary }]}>
              {user?.name || 'User Name'}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
              <Ionicons name="pencil" size={16} color={colors.primary} />
            </TouchableOpacity>
          </View>
          <Text style={[styles.userPhone, { color: colors.textSecondary }]}>
            {user?.phoneNumber || user?.email}
          </Text>
        </View>
        <View style={[styles.userAvatar, { backgroundColor: colors.primary + '20' }]}>
          <Text style={[styles.userInitials, { color: colors.primary }]}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: spacing.lg }]}>
        Your Information
      </Text>
      <View style={styles.gridContainer}>
        {menuItems.filter(i => i.requiresAuth).map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleMenuPress(item)}
            style={[styles.gridItem, { backgroundColor: colors.surface }]}
          >
            <View style={[styles.gridIcon, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon} size={24} color={item.color} />
            </View>
            <Text style={[styles.gridLabel, { color: colors.textPrimary }]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: spacing.xl }]}>
        Other Information
      </Text>
      <View style={[styles.listContainer, { backgroundColor: colors.surface }]}>
        {menuItems.filter(i => !i.requiresAuth).map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => handleMenuPress(item)}
            style={[styles.listRow, { borderBottomColor: colors.border }]}
          >
            <View style={[styles.listIcon, { backgroundColor: item.color + '15' }]}>
              <Ionicons name={item.icon} size={20} color={item.color} />
            </View>
            <Text style={[styles.listText, { color: colors.textPrimary }]}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>
      <ThemeSwitch />

      <TouchableOpacity
        onPress={() => setShowLogoutConfirm(true)}
        style={[styles.logoutButton, { borderColor: colors.error }]}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.error} />
        <Text style={[styles.logoutText, { color: colors.error }]}>Log Out</Text>
      </TouchableOpacity>

      <View style={{ height: 100 }} />
    </ScrollView>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader
        title="My Profile"
        showBack={false}
      />

      {!isAuthenticated ? renderGuestProfile() : renderUserProfile()}

      <LoginModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSuccess={() => setShowLoginModal(false)}
      />

      <ConfirmModal
        visible={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={async () => {
          try {
            await logout();
            showToast('Logged out successfully', 'success');
          } catch (e) {
            console.error('Logout error:', e);
            showToast('Failed to logout', 'error');
          }
        }}
        title="Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        icon="log-out-outline"
        iconColor={colors.error}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
  },
  guestHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
    marginBottom: spacing.lg,
  },
  guestAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  guestTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  guestSubtitle: {
    fontSize: 14,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  guestLoginButton: {
    minWidth: 200,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
  },
  userPhone: {
    fontSize: 14,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInitials: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginLeft: spacing.xs,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  gridItem: {
    width: '47%',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  gridIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  listContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.xl,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  listIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  listText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

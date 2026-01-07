import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors, brandColors } from '../../theme';

export const ProfileScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { shopkeeper, shop } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;

  const MenuItem = ({ icon, label, onPress, showBadge }) => (
    <TouchableOpacity 
      style={[styles.menuItem, { backgroundColor: colors.surface }]} 
      onPress={onPress}
      activeOpacity={0.92}
    >
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuIconContainer, { backgroundColor: brandColors.primary + '12' }]}>
          <Ionicons name={icon} size={22} color={brandColors.primary} />
        </View>
        <Text style={[styles.menuItemLabel, { color: colors.text }]}>{label}</Text>
      </View>
      <View style={styles.menuItemRight}>
        {showBadge && <View style={styles.badge} />}
        <Ionicons name="arrow-forward-ios" size={14} color={colors.textTertiary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <LinearGradient colors={[brandColors.gradientStart, brandColors.primary]} style={styles.header}>
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{shopkeeper?.name?.charAt(0) || 'S'}</Text>
          </View>
          <Text style={styles.name}>{shopkeeper?.name || 'Shop Owner'}</Text>
          <Text style={styles.email}>{shopkeeper?.email || 'owner@shop.com'}</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>SHOP</Text>
          <MenuItem icon="storefront" label="Shop Settings" onPress={() => navigation.navigate('ShopSettings')} />
          <MenuItem icon="wallet" label="Wallet" onPress={() => navigation.navigate('Wallet')} />
          <MenuItem icon="card" label="Payouts" onPress={() => navigation.navigate('Payouts')} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>GENERAL</Text>
          <MenuItem icon="notifications" label="Notifications" onPress={() => navigation.navigate('Notifications')} showBadge />
          <MenuItem icon="settings" label="Settings" onPress={() => navigation.navigate('Settings')} />
          <MenuItem icon="help-circle" label="Help & FAQ" onPress={() => navigation.navigate('FAQ')} />
        </View>

        <TouchableOpacity style={[styles.logoutButton, { backgroundColor: colors.error + '20' }]}>
          <Ionicons name="log-out" size={20} color={colors.error} />
          <Text style={[styles.logoutText, { color: colors.error }]}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    padding: 32, 
    alignItems: 'center', 
    borderBottomLeftRadius: 24, 
    borderBottomRightRadius: 24,
  },
  profileInfo: { alignItems: 'center' },
  avatar: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: 'rgba(255,255,255,0.25)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 16,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarText: { 
    fontSize: 32, 
    fontWeight: '700', 
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  name: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: '#FFFFFF', 
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  email: { 
    fontSize: 14, 
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
  },
  content: { flex: 1, padding: 20 },
  section: { marginBottom: 28 },
  sectionTitle: { 
    fontSize: 11, 
    fontWeight: '700', 
    marginBottom: 14, 
    marginLeft: 4,
    letterSpacing: 1.2,
  },
  menuItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 16, 
    borderRadius: 18, 
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  menuItemLeft: { 
    flexDirection: 'row', 
    alignItems: 'center',
    flex: 1,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuItemLabel: { 
    fontSize: 16, 
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  menuItemRight: { 
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 10,
  },
  badge: { 
    width: 8, 
    height: 8, 
    borderRadius: 4, 
    backgroundColor: '#EF4444',
  },
  logoutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 18, 
    borderRadius: 18, 
    marginTop: 16,
    gap: 10,
  },
  logoutText: { 
    fontSize: 16, 
    fontWeight: '600',
    letterSpacing: 0.1,
  },
});

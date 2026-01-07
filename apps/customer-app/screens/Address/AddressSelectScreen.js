import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useAddressStore } from '../../store/useAddressStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { EmptyState } from '../../components/EmptyState';
import { AddressCard } from '../../components/AddressCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { LoginModal } from '../../components/LoginModal';
import { showToast } from '../../components/Toast';

export const AddressSelectScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { user, isAuthenticated } = useAuthStore();
  const { addresses, selectedAddress, loading, fetchAddresses, deleteAddress, selectAddress } = useAddressStore();
  const colors = isDark ? darkColors : lightColors;
  const [showLoginModal, setShowLoginModal] = useState(false);

  const { onSelect } = route.params || {};

  useEffect(() => {
    if (isAuthenticated && user?.uid) {
      fetchAddresses(user.uid);
    }
  }, [isAuthenticated, user?.uid]);

  const handleAddNew = () => {
    navigation.navigate('AddEditAddress');
  };

  const handleEdit = (address) => {
    navigation.navigate('AddEditAddress', { address });
  };

  const handleDelete = (address) => {
    Alert.alert(
      'Delete Address',
      `Are you sure you want to delete this address?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          style: 'destructive',
          onPress: async () => {
            const success = await deleteAddress(user?.uid, address.id);
            if (success) {
              showToast('Address deleted', 'success');
            } else {
              showToast('Failed to delete address', 'error');
            }
          },
        },
      ]
    );
  };

  const handleSelect = (address) => {
    selectAddress(address);
    if (onSelect) {
      onSelect(address);
      navigation.goBack();
    }
  };



  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader title="Delivery Address" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Add New Address Button */}
        <TouchableOpacity
          onPress={handleAddNew}
          style={[styles.addButton, { backgroundColor: colors.surface, borderColor: colors.primary }]}
        >
          <View style={[styles.addIconContainer, { backgroundColor: colors.primary + '15' }]}>
            <Ionicons name="add" size={24} color={colors.primary} />
          </View>
          <Text style={[styles.addText, { color: colors.primary }]}>Add New Address</Text>
        </TouchableOpacity>

        {/* Saved Addresses */}
        {loading && addresses.length === 0 ? (
          <View style={styles.loadingContainer}>
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
              Loading addresses...
            </Text>
          </View>
        ) : addresses.length === 0 ? (
          <EmptyState
            icon="location-outline"
            title="No Saved Addresses"
            message="Add your first delivery address to get started"
            actionText="Add Address"
            onAction={handleAddNew}
          />
        ) : (
          <View style={styles.addressList}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
              SAVED ADDRESSES
            </Text>
            {addresses.map((address) => (
              <AddressCard
                key={address.id}
                address={address}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onSelect={handleSelect}
                isSelected={selectedAddress?.id === address.id}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    marginBottom: spacing.xl,
  },
  addIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  addText: {
    fontSize: 16,
    fontWeight: '700',
  },
  loadingContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 15,
  },
  addressList: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { lightColors, darkColors } from '../../theme';

export const ProfileScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const { deliveryPartner, logout } = useAuthStore();
  const colors = isDark ? darkColors : lightColors;
  const [profileImage, setProfileImage] = useState(null);
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [showBankForm, setShowBankForm] = useState(false);
  const [vehicleInfo, setVehicleInfo] = useState({
    type: deliveryPartner?.vehicleType || '',
    number: deliveryPartner?.vehicleNumber || '',
  });
  const [bankInfo, setBankInfo] = useState({
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',
  });

  const handleImagePicker = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  const handleSaveVehicle = () => {
    Alert.alert('Success', 'Vehicle details updated');
    setShowVehicleForm(false);
  };

  const handleSaveBank = () => {
    Alert.alert('Success', 'Bank details updated');
    setShowBankForm(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.navigate('Support')}
          style={styles.iconButton}
        >
          <Ionicons name="help-circle-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={handleImagePicker}
            style={styles.profileImageContainer}
          >
            {profileImage ? (
              <View style={[styles.profileImage, { borderColor: colors.border }]}>
                {/* In real app, use Image component */}
                <Ionicons name="person" size={48} color={colors.textSecondary} />
              </View>
            ) : (
              <View style={[styles.profileImage, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Ionicons name="person" size={48} color={colors.textSecondary} />
              </View>
            )}
            <View style={[styles.editImageButton, { backgroundColor: colors.primary }]}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          <Text style={[styles.profileName, { color: colors.text }]}>
            {deliveryPartner?.name || 'Delivery Partner'}
          </Text>
          <Text style={[styles.profileId, { color: colors.textSecondary }]}>
            ID: {deliveryPartner?.id || 'DP-001'}
          </Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={18} color={colors.warning} />
            <Text style={[styles.rating, { color: colors.text }]}>
              {deliveryPartner?.rating || 4.8}
            </Text>
            <Text style={[styles.totalDeliveries, { color: colors.textSecondary }]}>
              • {deliveryPartner?.totalDeliveries || 1245} deliveries
            </Text>
          </View>
        </View>

        {/* Personal Info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Personal Information</Text>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Phone</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {deliveryPartner?.phone || '+91 98765 43210'}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Email</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {deliveryPartner?.email || 'delivery@quickwear.com'}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="card-outline" size={20} color={colors.textSecondary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>License</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {deliveryPartner?.driverLicense || 'DL123456789'}
              </Text>
            </View>
          </View>
        </View>

        {/* Vehicle Info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Vehicle Information</Text>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => setShowVehicleForm(!showVehicleForm)}
            >
              <Ionicons
                name={showVehicleForm ? 'chevron-up' : 'pencil'}
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
          {!showVehicleForm ? (
            <>
              <View style={styles.infoRow}>
                <Ionicons name="bicycle-outline" size={20} color={colors.textSecondary} />
                <View style={styles.infoContent}>
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Vehicle Type</Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {vehicleInfo.type || deliveryPartner?.vehicleType || 'Bike'}
                  </Text>
                </View>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="card-outline" size={20} color={colors.textSecondary} />
                <View style={styles.infoContent}>
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Vehicle Number</Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {vehicleInfo.number || deliveryPartner?.vehicleNumber || 'MH-01-AB-1234'}
                  </Text>
                </View>
              </View>
            </>
          ) : (
            <View style={styles.form}>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Vehicle Type (e.g., Bike, Scooter)"
                  placeholderTextColor={colors.textSecondary}
                  value={vehicleInfo.type}
                  onChangeText={(text) => setVehicleInfo({ ...vehicleInfo, type: text })}
                />
              </View>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Vehicle Number"
                  placeholderTextColor={colors.textSecondary}
                  value={vehicleInfo.number}
                  onChangeText={(text) => setVehicleInfo({ ...vehicleInfo, number: text })}
                />
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleSaveVehicle}
                style={[styles.saveButton, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Bank Details */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Bank Details</Text>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() => setShowBankForm(!showBankForm)}
            >
              <Ionicons
                name={showBankForm ? 'chevron-up' : 'pencil'}
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>
          </View>
          {!showBankForm ? (
            bankInfo.accountNumber ? (
              <>
                <View style={styles.infoRow}>
                  <Ionicons name="card-outline" size={20} color={colors.textSecondary} />
                  <View style={styles.infoContent}>
                    <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Account Number</Text>
                    <Text style={[styles.infoValue, { color: colors.text }]}>
                      •••• {bankInfo.accountNumber.slice(-4)}
                    </Text>
                  </View>
                </View>
                <View style={styles.infoRow}>
                  <Ionicons name="business-outline" size={20} color={colors.textSecondary} />
                  <View style={styles.infoContent}>
                    <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>IFSC Code</Text>
                    <Text style={[styles.infoValue, { color: colors.text }]}>
                      {bankInfo.ifscCode}
                    </Text>
                  </View>
                </View>
              </>
            ) : (
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                Bank details not added
              </Text>
            )
          ) : (
            <View style={styles.form}>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Account Holder Name"
                  placeholderTextColor={colors.textSecondary}
                  value={bankInfo.accountHolderName}
                  onChangeText={(text) => setBankInfo({ ...bankInfo, accountHolderName: text })}
                />
              </View>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Account Number"
                  placeholderTextColor={colors.textSecondary}
                  value={bankInfo.accountNumber}
                  onChangeText={(text) => setBankInfo({ ...bankInfo, accountNumber: text })}
                  keyboardType="number-pad"
                />
              </View>
              <View style={[styles.inputContainer, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="IFSC Code"
                  placeholderTextColor={colors.textSecondary}
                  value={bankInfo.ifscCode}
                  onChangeText={(text) => setBankInfo({ ...bankInfo, ifscCode: text.toUpperCase() })}
                  autoCapitalize="characters"
                />
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleSaveBank}
                style={[styles.saveButton, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Settings */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => navigation.navigate('Notifications')}
            style={styles.settingItem}
          >
            <Ionicons name="notifications-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.settingLabel, { color: colors.text }]}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={handleLogout}
          style={[styles.logoutButton, { backgroundColor: colors.error + '20', borderColor: colors.error }]}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Text style={[styles.logoutButtonText, { color: colors.error }]}>Logout</Text>
        </TouchableOpacity>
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
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  profileHeader: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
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
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editImageButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  profileId: {
    fontSize: 14,
    marginBottom: 12,
    letterSpacing: 0.1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  totalDeliveries: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  section: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    marginBottom: 20,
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  form: {
    marginTop: 8,
  },
  inputContainer: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 12,
    justifyContent: 'center',
  },
  input: {
    fontSize: 15,
    letterSpacing: 0.1,
  },
  saveButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  emptyText: {
    fontSize: 14,
    fontStyle: 'italic',
    letterSpacing: 0.1,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  settingLabel: {
    flex: 1,
    fontSize: 15,
    letterSpacing: 0.1,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
    marginTop: 8,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});



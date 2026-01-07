import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, KeyboardAvoidingView, Image, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker, PROVIDER_GOOGLE, PROVIDER_DEFAULT } from '../../components/MapLib';
import { useThemeStore } from '../../store/useThemeStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useAddressStore } from '../../store/useAddressStore';
import { useLocationStore } from '../../store/useLocationStore';
import { lightColors, darkColors } from '../../theme';
import { spacing, borderRadius } from '../../theme/spacing';
import { AppHeader } from '../../components/AppHeader';
import { InputField } from '../../components/InputField';
import { PrimaryButton } from '../../components/PrimaryButton';
import { showToast } from '../../components/Toast';

const { width, height } = Dimensions.get('window');
const MAP_HEIGHT = height * 0.45;

const addressTypes = ['Home', 'Work', 'Other'];

export const AddEditAddressScreen = ({ navigation, route }) => {
  const { isDark } = useThemeStore();
  const { user } = useAuthStore();
  const { addAddress, updateAddress } = useAddressStore();
  const { reverseGeocode } = useLocationStore();
  const colors = isDark ? darkColors : lightColors;
  const existingAddress = route?.params?.address;
  const locationData = route?.params?.location;
  const autoFill = route?.params?.autoFill;
  const showVerificationPrompt = route?.params?.showVerificationPrompt; // New param
  const isEdit = !!existingAddress;

  const mapRef = useRef(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: existingAddress?.coordinates?.latitude || locationData?.latitude || 19.0760,
    longitude: existingAddress?.coordinates?.longitude || locationData?.longitude || 72.8777,
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,
  });
  const [isDragging, setIsDragging] = useState(false);

  // Debounce ref for reverse geocoding
  const timeoutRef = useRef(null);

  const [formData, setFormData] = useState({
    type: existingAddress?.type || 'Home',
    name: existingAddress?.name || user?.name || '',
    phone: existingAddress?.phone || user?.phone || '',
    address: existingAddress?.address || (autoFill && locationData?.address) || '',
    houseNo: existingAddress?.houseNo || '',
    floor: existingAddress?.floor || '',
    landmark: existingAddress?.landmark || '',
    coordinates: existingAddress?.coordinates || (locationData ? {
      latitude: locationData.latitude,
      longitude: locationData.longitude,
    } : null),
    isDefault: existingAddress?.isDefault || false,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim() || formData.phone.length < 10) {
      newErrors.phone = 'Valid phone number is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Area / Locality is required';
    }

    if (!formData.houseNo.trim()) {
      newErrors.houseNo = 'House / Flat No. is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      showToast('Please fill all required fields', 'error');
      return;
    }

    setLoading(true);
    try {
      if (isEdit) {
        const success = await updateAddress(user?.uid, existingAddress.id, formData);
        if (success) {
          showToast('Address updated successfully', 'success');
          navigation.goBack();
        } else {
          showToast('Failed to update address', 'error');
        }
      } else {
        const newAddress = await addAddress(user?.uid, formData);
        if (newAddress) {
          showToast('Address added successfully', 'success');
          navigation.goBack();
        } else {
          showToast('Failed to add address', 'error');
        }
      }
    } catch (error) {
      showToast('Something went wrong', 'error');
    } finally {
      setLoading(false);
    }
  };

  /* State for geocoding feedback */
  const [isGeocoding, setIsGeocoding] = useState(false);

  const onRegionChangeComplete = async (region) => {
    setIsDragging(false);
    // Update map region state
    setMapRegion(region);

    // Update form coordinates
    setFormData(prev => ({
      ...prev,
      coordinates: {
        latitude: region.latitude,
        longitude: region.longitude
      }
    }));

    // Start loading state
    setIsGeocoding(true);

    // Debounce reverse geocoding
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      try {
        const address = await reverseGeocode(region.latitude, region.longitude);
        if (address) {
          setFormData(prev => ({ ...prev, address: address }));
        }
      } catch (error) {
        console.log('Map Geocode Error', error);
      } finally {
        setIsGeocoding(false);
      }
      // Reduced from 1000ms to 400ms for snappier Blinkit-like feel
    }, 400);
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader
        title={isEdit ? 'Edit Address' : 'Add New Address'}
        onBack={() => navigation.goBack()}
      />

      <View style={{ flex: 1 }}>
        {/* Location Verification Banner (for auto-detected locations) */}
        {showVerificationPrompt && (
          <View style={[styles.verificationBanner, { backgroundColor: colors.primary + '15', borderBottomColor: colors.primary + '30' }]}>
            <View style={styles.verificationContent}>
              <Ionicons name="information-circle" size={20} color={colors.primary} />
              <Text style={[styles.verificationText, { color: colors.textPrimary }]}>
                Is this your location? <Text style={{ fontWeight: '600' }}>Drag the map</Text> to adjust or{' '}
                <Text
                  style={{ color: colors.primary, fontWeight: '600' }}
                  onPress={() => navigation.navigate('LocationSearch')}
                >
                  search manually
                </Text>
              </Text>
            </View>
          </View>
        )}

        {/* Map Section */}
        <View style={{ height: MAP_HEIGHT, width: '100%', overflow: 'hidden' }}>
          <MapView
            ref={mapRef}
            style={StyleSheet.absoluteFill}
            provider={PROVIDER_DEFAULT}
            region={mapRegion}
            onRegionChange={() => setIsDragging(true)}
            onRegionChangeComplete={onRegionChangeComplete}
            showsUserLocation
            showsMyLocationButton
          />

          {/* Center Pin Identifier */}
          <View style={styles.centerMarkerContainer} pointerEvents="none">
            <Ionicons
              name="location"
              size={36}
              color={colors.primary}
            />
            {isDragging && (
              <View style={[styles.markerTooltip, { backgroundColor: colors.surface }]}>
                <Text style={[styles.markerText, { color: colors.textPrimary }]}>
                  Release to set location
                </Text>
              </View>
            )}
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={[styles.content, { paddingBottom: 100 }]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Address Type */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                ADDRESS TYPE
              </Text>
              <View style={styles.typeContainer}>
                {addressTypes.map((type) => (
                  <TouchableOpacity
                    key={type}
                    activeOpacity={0.7}
                    onPress={() => updateField('type', type)}
                    style={[
                      styles.typeButton,
                      {
                        backgroundColor: formData.type === type ? colors.primary : colors.surface,
                        borderColor: formData.type === type ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        type === 'Home'
                          ? 'home'
                          : type === 'Work'
                            ? 'briefcase'
                            : 'location'
                      }
                      size={20}
                      color={formData.type === type ? '#FFFFFF' : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.typeText,
                        { color: formData.type === type ? '#FFFFFF' : colors.textPrimary },
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Location Map Placeholder / Header */}
            {/* Note: Map implementation will check Platform and key availability */}

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                ADDRESS DETAILS
              </Text>

              {/* Auto-filled Area/Road - Editable */}
              {/* Auto-filled Area/Road - Editable */}
              <View>
                <InputField
                  label="Area / Sector / Locality"
                  value={isGeocoding ? "Fetching location..." : formData.address}
                  onChangeText={(value) => updateField('address', value)}
                  placeholder="e.g. Sector 14, HSR Layout"
                  error={errors.address}
                  multiline
                  numberOfLines={2}
                  editable={!isGeocoding}
                  leftIcon={isGeocoding ? <ActivityIndicator size="small" color={colors.primary} /> : <Ionicons name="location" size={20} color={colors.primary} />}
                  style={[styles.areaInput, isGeocoding && { color: colors.textSecondary }]}
                />
                {isGeocoding && (
                  <View style={styles.loadingOverlay} pointerEvents="none" />
                )}
              </View>

              <View style={styles.row}>
                {/* House No */}
                <View style={{ flex: 1 }}>
                  <InputField
                    label="House No. / Flat / Building"
                    value={formData.houseNo}
                    onChangeText={(value) => updateField('houseNo', value)}
                    placeholder="e.g. H-102"
                    error={errors.houseNo}
                  />
                </View>
                <View style={{ width: spacing.md }} />
                {/* Floor */}
                <View style={{ flex: 1 }}>
                  <InputField
                    label="Floor (Optional)"
                    value={formData.floor}
                    onChangeText={(value) => updateField('floor', value)}
                    placeholder="e.g. 2nd Floor"
                  />
                </View>
              </View>

              {/* Landmark */}
              <InputField
                label="Nearby Landmark (Optional)"
                value={formData.landmark}
                onChangeText={(value) => updateField('landmark', value)}
                placeholder="e.g. Near Metro Station"
                leftIcon={<Ionicons name="flag-outline" size={20} color={colors.textSecondary} />}
              />
            </View>

            {/* Contact Details */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
                CONTACT INFO
              </Text>
              <InputField
                label="Receiver's Name"
                value={formData.name}
                onChangeText={(value) => updateField('name', value)}
                placeholder="Name of receiver"
                error={errors.name}
                leftIcon={<Ionicons name="person-outline" size={20} color={colors.textSecondary} />}
              />
              <InputField
                label="Phone Number"
                value={formData.phone}
                onChangeText={(value) => updateField('phone', value)}
                placeholder="Receiver's Phone Number"
                keyboardType="phone-pad"
                maxLength={10}
                error={errors.phone}
                leftIcon={<Ionicons name="call-outline" size={20} color={colors.textSecondary} />}
              />
            </View>
            {/* Location Detection Button */}
            {!autoFill && (
              <TouchableOpacity
                onPress={() => navigation.navigate('LocationPermission')}
                style={[styles.locationButton, { backgroundColor: colors.primary + '10', borderColor: colors.primary }]}
              >
                <Ionicons name="navigate" size={20} color={colors.primary} />
                <Text style={[styles.locationButtonText, { color: colors.primary }]}>
                  Use Current Location
                </Text>
              </TouchableOpacity>
            )}

            {autoFill && (
              <View style={[styles.locationDetectedBanner, { backgroundColor: colors.success + '15' }]}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={[styles.locationDetectedText, { color: colors.success }]}>
                  Location detected automatically
                </Text>
              </View>
            )}




            {/* Set as Default */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => updateField('isDefault', !formData.isDefault)}
              style={[styles.defaultContainer, { backgroundColor: colors.surface }]}
            >
              <View style={styles.defaultLeft}>
                <Ionicons name="star" size={20} color={formData.isDefault ? colors.warning : colors.textSecondary} />
                <Text style={[styles.defaultText, { color: colors.textPrimary }]}>
                  Set as default address
                </Text>
              </View>
              <View
                style={[
                  styles.checkbox,
                  {
                    backgroundColor: formData.isDefault ? colors.primary : 'transparent',
                    borderColor: formData.isDefault ? colors.primary : colors.border,
                  },
                ]}
              >
                {formData.isDefault && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </View>
            </TouchableOpacity>
          </ScrollView>

          {/* Save Button */}
          <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
            <PrimaryButton
              title={isEdit ? 'Update Address' : 'Save Address'}
              onPress={handleSave}
              loading={loading}
              fullWidth
            />
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView >
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  typeContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    gap: spacing.xs,
  },
  typeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
  },
  areaInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  defaultContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  defaultLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  defaultText: {
    fontSize: 15,
    fontWeight: '500',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  locationButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  locationDetectedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  locationDetectedText: {
    fontSize: 14,
    fontWeight: '600',
  },
  verificationBanner: {
    padding: spacing.md,
    borderBottomWidth: 1,
  },
  verificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  verificationText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  centerMarkerContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    marginTop: -18, // Offset half of icon size (36) to pinpoint the bottom tip
  },
  markerTooltip: {
    position: 'absolute',
    top: -40,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  markerText: {
    fontSize: 12,
    fontWeight: '600',
  },
});

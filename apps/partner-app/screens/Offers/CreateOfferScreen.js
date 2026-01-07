import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';

export const CreateOfferScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  
  const [offerTitle, setOfferTitle] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState('');
  const [minOrder, setMinOrder] = useState('');
  const [maxDiscount, setMaxDiscount] = useState('');
  const [validFrom, setValidFrom] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    // Create offer logic
    navigation.goBack();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Offer Preview Card */}
        <LinearGradient
          colors={[brandColors.gradientStart, brandColors.primary]}
          style={styles.previewCard}
        >
          <View style={styles.previewBadge}>
            <Ionicons name="pricetag" size={24} color="#FFFFFF" />
          </View>
          <Text style={styles.previewTitle}>
            {offerTitle || 'Your Offer Title'}
          </Text>
          <Text style={styles.previewDiscount}>
            {discountType === 'percentage' 
              ? `${discountValue || '0'}% OFF` 
              : `₹${discountValue || '0'} OFF`}
          </Text>
          <Text style={styles.previewCondition}>
            {minOrder ? `On orders above ₹${minOrder}` : 'No minimum order'}
          </Text>
        </LinearGradient>

        {/* Offer Title */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Offer Title *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="e.g., Weekend Sale, Flash Deal"
            placeholderTextColor={colors.placeholder}
            value={offerTitle}
            onChangeText={setOfferTitle}
          />
        </View>

        {/* Discount Type */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Discount Type *</Text>
          <View style={styles.discountTypeContainer}>
            <TouchableOpacity
              style={[
                styles.discountTypeButton,
                discountType === 'percentage' && { backgroundColor: brandColors.primary },
                { borderColor: colors.border }
              ]}
              onPress={() => setDiscountType('percentage')}
              activeOpacity={0.7}
            >
              <Ionicons 
                name="percent" 
                size={20} 
                color={discountType === 'percentage' ? '#FFFFFF' : colors.text} 
              />
              <Text style={[
                styles.discountTypeText,
                { color: discountType === 'percentage' ? '#FFFFFF' : colors.text }
              ]}>
                Percentage
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.discountTypeButton,
                discountType === 'flat' && { backgroundColor: brandColors.primary },
                { borderColor: colors.border }
              ]}
              onPress={() => setDiscountType('flat')}
              activeOpacity={0.7}
            >
              <Ionicons 
                name="cash" 
                size={20} 
                color={discountType === 'flat' ? '#FFFFFF' : colors.text} 
              />
              <Text style={[
                styles.discountTypeText,
                { color: discountType === 'flat' ? '#FFFFFF' : colors.text }
              ]}>
                Flat Amount
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Discount Value */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
            <Text style={[styles.label, { color: colors.text }]}>
              {discountType === 'percentage' ? 'Discount (%)' : 'Discount (₹)'} *
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              placeholder={discountType === 'percentage' ? '10' : '100'}
              placeholderTextColor={colors.placeholder}
              value={discountValue}
              onChangeText={setDiscountValue}
              keyboardType="numeric"
            />
          </View>
          {discountType === 'percentage' && (
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={[styles.label, { color: colors.text }]}>Max Discount (₹)</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                placeholder="500"
                placeholderTextColor={colors.placeholder}
                value={maxDiscount}
                onChangeText={setMaxDiscount}
                keyboardType="numeric"
              />
            </View>
          )}
        </View>

        {/* Minimum Order */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Minimum Order Value (₹)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="999"
            placeholderTextColor={colors.placeholder}
            value={minOrder}
            onChangeText={setMinOrder}
            keyboardType="numeric"
          />
        </View>

        {/* Validity Period */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
            <Text style={[styles.label, { color: colors.text }]}>Valid From *</Text>
            <TouchableOpacity 
              style={[styles.input, styles.dateInput, { backgroundColor: colors.surface, borderColor: colors.border }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.dateText, { color: validFrom ? colors.text : colors.placeholder }]}>
                {validFrom || 'Select date'}
              </Text>
              <Ionicons name="calendar" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={[styles.label, { color: colors.text }]}>Valid Until *</Text>
            <TouchableOpacity 
              style={[styles.input, styles.dateInput, { backgroundColor: colors.surface, borderColor: colors.border }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.dateText, { color: validUntil ? colors.text : colors.placeholder }]}>
                {validUntil || 'Select date'}
              </Text>
              <Ionicons name="calendar" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="Add offer terms and conditions"
            placeholderTextColor={colors.placeholder}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Active Status */}
        <View style={[styles.switchContainer, { backgroundColor: colors.surface }]}>
          <View style={styles.switchLeft}>
            <Ionicons name="power" size={24} color={brandColors.primary} />
            <View style={styles.switchTextContainer}>
              <Text style={[styles.switchLabel, { color: colors.text }]}>Activate Offer</Text>
              <Text style={[styles.switchDescription, { color: colors.textSecondary }]}>
                Make this offer live immediately
              </Text>
            </View>
          </View>
          <Switch
            value={isActive}
            onValueChange={setIsActive}
            trackColor={{ false: colors.border, true: brandColors.primary + '50' }}
            thumbColor={isActive ? brandColors.primary : colors.textSecondary}
          />
        </View>

        {/* Info Card */}
        <View style={[styles.infoCard, { backgroundColor: colors.info + '15' }]}>
          <Ionicons name="information-circle" size={24} color={colors.info} />
          <Text style={[styles.infoText, { color: colors.info }]}>
            Offers will be visible to all customers browsing your shop. Make sure to set realistic discount values.
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Create Button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreate}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[brandColors.gradientStart, brandColors.primary]}
            style={styles.createButtonGradient}
          >
            <Ionicons name="pricetag" size={20} color="#FFFFFF" />
            <Text style={styles.createButtonText}>Create Offer</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20 },
  previewCard: {
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  previewBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  previewTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  previewDiscount: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  previewCondition: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  row: {
    flexDirection: 'row',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    paddingTop: 16,
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateText: {
    fontSize: 16,
  },
  discountTypeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  discountTypeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 2,
    gap: 8,
  },
  discountTypeText: {
    fontSize: 15,
    fontWeight: '600',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  switchLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  switchTextContainer: {
    flex: 1,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  switchDescription: {
    fontSize: 13,
  },
  infoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    gap: 12,
    marginBottom: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  createButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  createButtonGradient: {
    flexDirection: 'row',
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

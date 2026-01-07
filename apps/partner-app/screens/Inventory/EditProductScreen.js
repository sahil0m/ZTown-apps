import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { products } from '../../data/mockData';

export const EditProductScreen = ({ route, navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const { productId } = route.params || {};
  
  const product = products.find(p => p.id === productId) || products[0];
  
  const [productName, setProductName] = useState(product.name);
  const [category, setCategory] = useState(product.category);
  const [price, setPrice] = useState(product.price.toString());
  const [stock, setStock] = useState(product.stock.toString());
  const [description, setDescription] = useState('Premium quality product with excellent fabric and finish.');
  const [selectedSizes, setSelectedSizes] = useState(['M', 'L', 'XL']);
  const [selectedColors, setSelectedColors] = useState(['#000000', '#FFFFFF']);

  const handleSave = () => {
    Alert.alert('Success', 'Product updated successfully!');
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Deleted', 'Product deleted successfully');
            navigation.goBack();
          }
        },
      ]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={[styles.imageContainer, { backgroundColor: colors.surface }]}>
          <Image source={{ uri: product.image }} style={styles.productImage} />
          <TouchableOpacity 
            style={[styles.changeImageButton, { backgroundColor: brandColors.primary }]}
            activeOpacity={0.8}
          >
            <Ionicons name="camera" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Product Name */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Product Name *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="Enter product name"
            placeholderTextColor={colors.placeholder}
            value={productName}
            onChangeText={setProductName}
          />
        </View>

        {/* Category */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Category *</Text>
          <TouchableOpacity 
            style={[styles.input, styles.selectInput, { backgroundColor: colors.surface, borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Text style={[styles.selectText, { color: colors.text }]}>
              {category}
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Price & Stock Row */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
            <Text style={[styles.label, { color: colors.text }]}>Price (₹) *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              placeholder="Price"
              placeholderTextColor={colors.placeholder}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
            />
          </View>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={[styles.label, { color: colors.text }]}>Stock *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              placeholder="Stock"
              placeholderTextColor={colors.placeholder}
              value={stock}
              onChangeText={setStock}
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="Enter product description"
            placeholderTextColor={colors.placeholder}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Sizes */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Available Sizes</Text>
          <View style={styles.sizeContainer}>
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.sizeButton, 
                  { 
                    backgroundColor: selectedSizes.includes(size) ? brandColors.primary : colors.surface,
                    borderColor: selectedSizes.includes(size) ? brandColors.primary : colors.border 
                  }
                ]}
                onPress={() => toggleSize(size)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.sizeText, 
                  { color: selectedSizes.includes(size) ? '#FFFFFF' : colors.text }
                ]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Colors */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Available Colors</Text>
          <View style={styles.colorContainer}>
            {['#000000', '#FFFFFF', '#FF0000', '#0000FF', '#00FF00', '#FFFF00'].map((color) => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.colorButton, 
                  { 
                    backgroundColor: color, 
                    borderColor: selectedColors.includes(color) ? brandColors.primary : colors.border,
                    borderWidth: selectedColors.includes(color) ? 3 : 2,
                  }
                ]}
                onPress={() => toggleColor(color)}
                activeOpacity={0.7}
              >
                {selectedColors.includes(color) && (
                  <Ionicons 
                    name="checkmark" 
                    size={24} 
                    color={color === '#FFFFFF' ? '#000000' : '#FFFFFF'} 
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Product Stats */}
        <View style={[styles.statsCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.statsTitle, { color: colors.text }]}>Product Performance</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="cart" size={20} color={brandColors.primary} />
              <Text style={[styles.statValue, { color: colors.text }]}>{product.sales}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Sales</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="eye" size={20} color={colors.info} />
              <Text style={[styles.statValue, { color: colors.text }]}>{product.sales * 8}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Views</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="star" size={20} color={colors.warning} />
              <Text style={[styles.statValue, { color: colors.text }]}>4.5</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Rating</Text>
            </View>
          </View>
        </View>

        {/* Delete Button */}
        <TouchableOpacity
          style={[styles.deleteButton, { backgroundColor: colors.error + '15' }]}
          onPress={handleDelete}
          activeOpacity={0.7}
        >
          <Ionicons name="trash" size={20} color={colors.error} />
          <Text style={[styles.deleteButtonText, { color: colors.error }]}>Delete Product</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Save Button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[brandColors.gradientStart, brandColors.primary]}
            style={styles.saveButtonGradient}
          >
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20 },
  imageContainer: {
    height: 240,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  changeImageButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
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
  selectInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    fontSize: 16,
  },
  textArea: {
    height: 120,
    paddingTop: 16,
  },
  sizeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  sizeButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    margin: 4,
  },
  sizeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  colorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  colorButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    margin: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsCard: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    marginBottom: 20,
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  saveButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  saveButtonGradient: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

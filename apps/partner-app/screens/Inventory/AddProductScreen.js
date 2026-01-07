import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, Alert, ActivityIndicator, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { batchAnalyzeImages } from '../../services/aiService';
import { PRODUCT_CATEGORIES, SIZE_CHARTS } from '../../constants';

// Conditionally import ImageManipulator only on native platforms
let ImageManipulator;
if (Platform.OS !== 'web') {
  ImageManipulator = require('expo-image-manipulator');
}

export const AddProductScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  
  const [images, setImages] = useState([]);
  const [processedImages, setProcessedImages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiDetected, setAiDetected] = useState(false);
  
  // Product details (auto-filled by AI, but editable)
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [productColors, setProductColors] = useState([]);
  const [fabric, setFabric] = useState('');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [confidence, setConfidence] = useState(0);

  // Pick images from gallery
  const pickImages = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant camera roll permissions to upload images.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 0.8,
        aspect: [1, 1],
      });

      if (!result.canceled && result.assets) {
        const newImages = result.assets.slice(0, 10 - images.length);
        const compressedImages = await Promise.all(
          newImages.map(asset => compressImage(asset.uri))
        );
        
        setImages([...images, ...compressedImages]);
        
        // Auto-process if this is the first batch
        if (images.length === 0 && !aiDetected) {
          processImagesWithAI([...images, ...compressedImages]);
        }
      }
    } catch (error) {
      console.error('Image picker error:', error);
      Alert.alert('Error', 'Failed to pick images. Please try again.');
    }
  };

  // Take photo with camera
  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant camera permissions to take photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        aspect: [1, 1],
      });

      if (!result.canceled && result.assets[0]) {
        const compressed = await compressImage(result.assets[0].uri);
        setImages([...images, compressed]);
        
        if (images.length === 0 && !aiDetected) {
          processImagesWithAI([...images, compressed]);
        }
      }
    } catch (error) {
      console.error('Camera error:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  // Compress image for faster processing
  const compressImage = async (uri) => {
    // Skip compression on web or if ImageManipulator not available
    if (Platform.OS === 'web' || !ImageManipulator) {
      return uri;
    }
    
    try {
      const manipResult = await ImageManipulator.manipulateAsync(
        uri,
        [{ resize: { width: 1024 } }],
        { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
      );
      return manipResult.uri;
    } catch (error) {
      return uri;
    }
  };

  // Process images with AI
  const processImagesWithAI = async (imageUris) => {
    if (imageUris.length === 0) return;

    setIsProcessing(true);
    
    try {
      // Show processing message
      Alert.alert(
        '🤖 AI Processing',
        'Analyzing images and detecting product details...\nThis may take 10-15 seconds.',
        [{ text: 'OK' }]
      );

      const results = await batchAnalyzeImages(imageUris);
      
      // Auto-fill form with AI results
      setProductName(results.name);
      setCategory(results.category);
      setDescription(results.description);
      setProductColors(results.colors);
      setFabric(results.fabric);
      setConfidence(results.confidence);
      setProcessedImages(results.processedImages || imageUris);
      setAiDetected(true);

      Alert.alert(
        '✅ AI Detection Complete',
        `Product details detected with ${Math.round(results.confidence * 100)}% confidence.\n\nYou can edit any field before saving.`,
        [{ text: 'Got it!' }]
      );
    } catch (error) {
      console.error('AI processing error:', error);
      Alert.alert('Info', 'AI processing unavailable. Please fill details manually.');
      setProcessedImages(imageUris);
    } finally {
      setIsProcessing(false);
    }
  };

  // Remove image
  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setProcessedImages(processedImages.filter((_, i) => i !== index));
  };

  // Toggle size selection
  const toggleSize = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  // Toggle color selection
  const toggleColor = (color) => {
    setProductColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  // Save product
  const handleSave = () => {
    if (!productName || !category || !price || images.length === 0) {
      Alert.alert('Missing Information', 'Please fill all required fields and add at least one image.');
      return;
    }

    Alert.alert('Success', 'Product added successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* AI Status Banner */}
        {aiDetected && (
          <View style={[styles.aiBanner, { backgroundColor: brandColors.primary + '15' }]}>
            <Ionicons name="sparkles" size={20} color={brandColors.primary} />
            <Text style={[styles.aiBannerText, { color: brandColors.primary }]}>
              AI detected product details ({Math.round(confidence * 100)}% confidence)
            </Text>
          </View>
        )}

        {/* Image Upload Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Product Images * {images.length > 0 && `(${images.length}/10)`}
          </Text>
          
          <View style={styles.imageGrid}>
            {(processedImages.length > 0 ? processedImages : images).map((uri, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image source={{ uri }} style={styles.productImage} />
                {index === 0 && (
                  <View style={[styles.primaryBadge, { backgroundColor: brandColors.primary }]}>
                    <Text style={styles.primaryText}>Primary</Text>
                  </View>
                )}
                <TouchableOpacity
                  style={[styles.removeButton, { backgroundColor: colors.error }]}
                  onPress={() => removeImage(index)}
                >
                  <Ionicons name="close" size={16} color="#FFFFFF" />
                </TouchableOpacity>
                {isProcessing && (
                  <View style={styles.processingOverlay}>
                    <ActivityIndicator color="#FFFFFF" />
                  </View>
                )}
              </View>
            ))}
            
            {images.length < 10 && (
              <>
                <TouchableOpacity
                  style={[styles.addImageButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={pickImages}
                >
                  <Ionicons name="images" size={32} color={brandColors.primary} />
                  <Text style={[styles.addImageText, { color: colors.textSecondary }]}>
                    Add Photos
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.addImageButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                  onPress={takePhoto}
                >
                  <Ionicons name="camera" size={32} color={brandColors.primary} />
                  <Text style={[styles.addImageText, { color: colors.textSecondary }]}>
                    Take Photo
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          {images.length > 0 && !aiDetected && !isProcessing && (
            <TouchableOpacity
              style={[styles.aiButton, { backgroundColor: brandColors.primary }]}
              onPress={() => processImagesWithAI(images)}
            >
              <Ionicons name="sparkles" size={20} color="#FFFFFF" />
              <Text style={styles.aiButtonText}>Detect Product Details with AI</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Product Name */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Product Name *</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="e.g., Blue Denim Jacket"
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
          >
            <Text style={[styles.selectText, { color: category ? colors.text : colors.placeholder }]}>
              {category || 'Select category'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Price & Stock */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
            <Text style={[styles.label, { color: colors.text }]}>Price (₹) *</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
              placeholder="499"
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
              placeholder="50"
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
            placeholder="Product description..."
            placeholderTextColor={colors.placeholder}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Colors */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Colors</Text>
          <View style={styles.chipContainer}>
            {['Black', 'White', 'Blue', 'Red', 'Green', 'Yellow', 'Pink', 'Brown'].map((color) => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.chip,
                  {
                    backgroundColor: productColors.includes(color) ? brandColors.primary : colors.surface,
                    borderColor: productColors.includes(color) ? brandColors.primary : colors.border,
                  },
                ]}
                onPress={() => toggleColor(color)}
              >
                <Text style={[styles.chipText, { color: productColors.includes(color) ? '#FFFFFF' : colors.text }]}>
                  {color}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Fabric */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Fabric/Material</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            placeholder="e.g., Cotton, Denim, Silk"
            placeholderTextColor={colors.placeholder}
            value={fabric}
            onChangeText={setFabric}
          />
        </View>

        {/* Sizes */}
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Available Sizes</Text>
          <View style={styles.chipContainer}>
            {SIZE_CHARTS.CLOTHING.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selectedSizes.includes(size) ? brandColors.primary : colors.surface,
                    borderColor: selectedSizes.includes(size) ? brandColors.primary : colors.border,
                  },
                ]}
                onPress={() => toggleSize(size)}
              >
                <Text style={[styles.chipText, { color: selectedSizes.includes(size) ? '#FFFFFF' : colors.text }]}>
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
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
          >
            <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>Add Product</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Processing Overlay */}
      {isProcessing && (
        <View style={styles.processingModal}>
          <View style={[styles.processingContent, { backgroundColor: colors.surface }]}>
            <ActivityIndicator size="large" color={brandColors.primary} />
            <Text style={[styles.processingText, { color: colors.text }]}>
              AI is analyzing your images...
            </Text>
            <Text style={[styles.processingSubtext, { color: colors.textSecondary }]}>
              This may take 10-15 seconds
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20 },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    gap: 10,
  },
  aiBannerText: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  imageContainer: {
    width: '31%',
    aspectRatio: 1,
    margin: '1%',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
  },
  primaryBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  removeButton: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addImageButton: {
    width: '31%',
    aspectRatio: 1,
    margin: '1%',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addImageText: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  aiButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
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
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  selectInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: {
    fontSize: 15,
  },
  textArea: {
    height: 100,
    paddingTop: 14,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.5,
    margin: 4,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
  },
  saveButton: {
    borderRadius: 14,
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
    fontSize: 16,
    fontWeight: '600',
  },
  processingModal: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingContent: {
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 250,
  },
  processingText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    textAlign: 'center',
  },
  processingSubtext: {
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
});

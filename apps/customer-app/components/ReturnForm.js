import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Image } from 'react-native';
import { Formik } from 'formik';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

const returnReasons = [
  'Wrong Size',
  'Quality Issue',
  'Not as Described',
  'Damaged Item',
  'Changed Mind',
  'Other',
];

export const ReturnForm = ({ onSubmit }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [selectedImages, setSelectedImages] = useState([]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets) {
      setSelectedImages([...selectedImages, ...result.assets.map((asset) => asset.uri)]);
    }
  };

  return (
    <Formik
      initialValues={{ reason: '', description: '' }}
      onSubmit={(values) => {
        onSubmit({ ...values, images: selectedImages });
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, values, setFieldValue }) => (
        <ScrollView style={styles.container}>
          <Text style={[styles.label, { color: colors.text }]}>Select Reason</Text>
          <View style={styles.reasonsContainer}>
            {returnReasons.map((reason) => (
              <TouchableOpacity
                key={reason}
                onPress={() => setFieldValue('reason', reason)}
                style={[
                  styles.reasonChip,
                  {
                    backgroundColor:
                      values.reason === reason ? colors.primary + '20' : colors.surface,
                    borderColor: values.reason === reason ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.reasonText,
                    {
                      color: values.reason === reason ? colors.primary : colors.text,
                    },
                  ]}
                >
                  {reason}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Description (Optional)</Text>
          <View
            style={[
              styles.inputContainer,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Describe the issue..."
              placeholderTextColor={colors.textSecondary}
              multiline
              numberOfLines={4}
              value={values.description}
              onChangeText={handleChange('description')}
              onBlur={handleBlur('description')}
            />
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Attach Photos</Text>
          <TouchableOpacity
            onPress={pickImage}
            style={[styles.imageButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
          >
            <Ionicons name="camera-outline" size={24} color={colors.primary} />
            <Text style={[styles.imageButtonText, { color: colors.primary }]}>Add Photos</Text>
          </TouchableOpacity>

          {selectedImages.length > 0 && (
            <View style={styles.imagesContainer}>
              {selectedImages.map((uri, index) => (
                <View key={index} style={styles.imagePreview}>
                  <Image source={{ uri }} style={styles.previewImage} />
                  <TouchableOpacity
                    style={styles.removeImage}
                    onPress={() =>
                      setSelectedImages(selectedImages.filter((_, i) => i !== index))
                    }
                  >
                    <Ionicons name="close-circle" size={20} color={colors.error} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!values.reason}
            style={[
              styles.submitButton,
              {
                backgroundColor: values.reason ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={styles.submitButtonText}>Submit Return Request</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 8,
  },
  reasonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  reasonChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  reasonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  inputContainer: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 16,
  },
  input: {
    fontSize: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    marginBottom: 16,
  },
  imageButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  removeImage: {
    position: 'absolute',
    top: -8,
    right: -8,
  },
  submitButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});


import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

const sizeChart = {
  Clothing: {
    'S': { 'Chest (inches)': '36-38', 'Waist (inches)': '30-32', 'Length (inches)': '28' },
    'M': { 'Chest (inches)': '38-40', 'Waist (inches)': '32-34', 'Length (inches)': '29' },
    'L': { 'Chest (inches)': '40-42', 'Waist (inches)': '34-36', 'Length (inches)': '30' },
    'XL': { 'Chest (inches)': '42-44', 'Waist (inches)': '36-38', 'Length (inches)': '31' },
  },
  Footwear: {
    '7': { 'US': '7', 'UK': '6', 'EU': '40', 'CM': '25' },
    '8': { 'US': '8', 'UK': '7', 'EU': '41', 'CM': '26' },
    '9': { 'US': '9', 'UK': '8', 'EU': '42', 'CM': '27' },
    '10': { 'US': '10', 'UK': '9', 'EU': '43', 'CM': '28' },
    '11': { 'US': '11', 'UK': '10', 'EU': '44', 'CM': '29' },
  },
};

export const SizeGuide = ({ visible, onClose, category = 'Clothing' }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const chart = sizeChart[category] || sizeChart.Clothing;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContainer, { backgroundColor: colors.card }]}>
          <SafeAreaView style={styles.container}>
            <View style={[styles.header, { borderBottomColor: colors.border }]}>
              <Text style={[styles.headerTitle, { color: colors.text }]}>Size Guide</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
              <Text style={[styles.infoText, { color: colors.textSecondary }]}>
                Select the size that fits you best based on the measurements below.
              </Text>

              <View style={[styles.table, { backgroundColor: colors.surface }]}>
                <View style={[styles.tableHeader, { backgroundColor: colors.primary + '15' }]}>
                  <Text style={[styles.tableHeaderText, { color: colors.text }]}>Size</Text>
                  {Object.keys(chart[Object.keys(chart)[0]]).map((key) => (
                    <Text key={key} style={[styles.tableHeaderText, { color: colors.text }]}>
                      {key}
                    </Text>
                  ))}
                </View>
                {Object.entries(chart).map(([size, measurements]) => (
                  <View key={size} style={[styles.tableRow, { borderBottomColor: colors.border }]}>
                    <Text style={[styles.sizeText, { color: colors.text, fontWeight: '700' }]}>{size}</Text>
                    {Object.values(measurements).map((value, index) => (
                      <Text key={index} style={[styles.measurementText, { color: colors.text }]}>
                        {value}
                      </Text>
                    ))}
                  </View>
                ))}
              </View>

              <View style={[styles.tipBox, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '30' }]}>
                <Ionicons name="information-circle" size={20} color={colors.primary} />
                <Text style={[styles.tipText, { color: colors.text }]}>
                  Tip: If you're between sizes, we recommend choosing the larger size for a more comfortable fit.
                </Text>
              </View>
            </ScrollView>
          </SafeAreaView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    height: '75%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
  },
  table: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    padding: 12,
  },
  tableHeaderText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
  },
  sizeText: {
    flex: 1,
    fontSize: 14,
    textAlign: 'center',
  },
  measurementText: {
    flex: 1,
    fontSize: 13,
    textAlign: 'center',
  },
  tipBox: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
});


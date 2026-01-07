import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors, brandColors } from '../../theme';
import { products } from '../../data/mockData';

export const InventoryScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.header, { backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Inventory</Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: brandColors.primary }]}
          onPress={() => navigation.navigate('AddProduct')}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {products.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={[styles.productCard, { backgroundColor: colors.surface }]}
            onPress={() => navigation.navigate('EditProduct', { productId: product.id })}
            activeOpacity={0.95}
          >
            <View style={styles.productImageContainer}>
              <Image source={{ uri: product.image }} style={styles.productImage} />
              <View style={[
                styles.stockIndicator,
                { backgroundColor: product.stock < 10 ? colors.error : colors.success }
              ]} />
            </View>
            <View style={styles.productInfo}>
              <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>
                {product.name}
              </Text>
              <Text style={[styles.productCategory, { color: colors.textSecondary }]}>
                {product.category}
              </Text>
              <View style={styles.productDetails}>
                <Text style={[styles.productPrice, { color: brandColors.primary }]}>₹{product.price}</Text>
                <View style={[
                  styles.stockBadge, 
                  { backgroundColor: product.stock < 10 ? colors.error + '12' : colors.success + '12' }
                ]}>
                  <Text style={[
                    styles.productStock, 
                    { color: product.stock < 10 ? colors.error : colors.success }
                  ]}>
                    {product.stock} in stock
                  </Text>
                </View>
              </View>
            </View>
            <Ionicons name="arrow-forward" size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 20,
    borderBottomWidth: 1,
  },
  title: { 
    fontSize: 28, 
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  addButton: { 
    width: 52, 
    height: 52, 
    borderRadius: 26, 
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: '#B4D455',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  content: { flex: 1, padding: 20 },
  productCard: { 
    flexDirection: 'row', 
    padding: 16, 
    borderRadius: 16, 
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 12,
    elevation: 1,
  },
  productImageContainer: {
    width: 72,
    height: 72,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F5F5F5',
    position: 'relative',
  },
  productImage: { 
    width: '100%', 
    height: '100%',
  },
  stockIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  productInfo: { 
    flex: 1, 
    marginLeft: 14, 
    justifyContent: 'center',
  },
  productName: { 
    fontSize: 16, 
    fontWeight: '600', 
    marginBottom: 5,
    letterSpacing: -0.2,
  },
  productCategory: { 
    fontSize: 13, 
    marginBottom: 8,
    letterSpacing: 0.1,
  },
  productDetails: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
  },
  productPrice: { 
    fontSize: 18, 
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  stockBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  productStock: { 
    fontSize: 11, 
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../constants/colors';
import { MERCHANDISE_ITEMS } from '../constants/mockData';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';

export default function MerchandiseScreen() {
  const addToCart = useAppStore((state) => state.addToCart);
  const [selectedItems, setSelectedItems] = useState<{[key: string]: {color?: string, size?: string}}>({});

  const handleColorSelect = (itemId: string, color: string) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: { ...prev[itemId], color }
    }));
  };

  const handleSizeSelect = (itemId: string, size: string) => {
    setSelectedItems(prev => ({
      ...prev,
      [itemId]: { ...prev[itemId], size }
    }));
  };

  const handleAddToCart = (item: any) => {
    const selected = selectedItems[item.id];
    addToCart({
      id: `${item.id}-${Date.now()}`,
      item,
      quantity: 1,
      selectedColor: selected?.color,
      selectedSize: selected?.size,
      type: 'merchandise',
    });
  };

  const categories = Array.from(new Set(MERCHANDISE_ITEMS.map(item => item.category)));

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Merchandise</Text>
        <Text style={styles.subtitle}>Take home a piece of The Chocolate Room</Text>
      </View>

      {categories.map((category) => (
        <View key={category} style={styles.categorySection}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {MERCHANDISE_ITEMS.filter(item => item.category === category).map((item) => (
            <View key={item.id} style={styles.productCard}>
              <Image source={{ uri: item.image }} style={styles.productImage} />
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productDescription}>{item.description}</Text>
                <Text style={styles.productPrice}>₹{item.price}</Text>

                {/* Color Selection */}
                {item.colors && (
                  <View style={styles.optionSection}>
                    <Text style={styles.optionLabel}>Colors:</Text>
                    <View style={styles.colorOptions}>
                      {item.colors.map((color) => (
                        <TouchableOpacity
                          key={color}
                          style={[
                            styles.colorButton,
                            { backgroundColor: color },
                            selectedItems[item.id]?.color === color && styles.colorButtonSelected,
                          ]}
                          onPress={() => handleColorSelect(item.id, color)}
                        />
                      ))}
                    </View>
                  </View>
                )}

                {/* Size Selection */}
                {item.sizes && (
                  <View style={styles.optionSection}>
                    <Text style={styles.optionLabel}>Sizes:</Text>
                    <View style={styles.sizeOptions}>
                      {item.sizes.map((size) => (
                        <TouchableOpacity
                          key={size}
                          style={[
                            styles.sizeButton,
                            selectedItems[item.id]?.size === size && styles.sizeButtonSelected,
                          ]}
                          onPress={() => handleSizeSelect(item.id, size)}
                        >
                          <Text
                            style={[
                              styles.sizeText,
                              selectedItems[item.id]?.size === size && styles.sizeTextSelected,
                            ]}
                          >
                            {size}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}

                {/* Add to Cart Button */}
                <TouchableOpacity
                  style={styles.addButton}
                  onPress={() => handleAddToCart(item)}
                >
                  <Ionicons name="cart" size={20} color={Colors.cocoa} />
                  <Text style={styles.addButtonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      ))}

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Why Shop With Us</Text>
        <View style={styles.featureRow}>
          <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          <Text style={styles.featureText}>Premium Quality Materials</Text>
        </View>
        <View style={styles.featureRow}>
          <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          <Text style={styles.featureText}>Exclusive Designs</Text>
        </View>
        <View style={styles.featureRow}>
          <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          <Text style={styles.featureText}>Perfect Gift Options</Text>
        </View>
        <View style={styles.featureRow}>
          <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          <Text style={styles.featureText}>Fast Delivery</Text>
        </View>
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cocoa,
  },
  header: {
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.cream,
    textAlign: 'center',
  },
  categorySection: {
    padding: 16,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 16,
  },
  productCard: {
    backgroundColor: Colors.espresso,
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  productImage: {
    width: '100%',
    height: 250,
  },
  productInfo: {
    padding: 16,
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 8,
  },
  productDescription: {
    fontSize: 14,
    color: Colors.lightGray,
    marginBottom: 12,
  },
  productPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 16,
  },
  optionSection: {
    marginBottom: 16,
  },
  optionLabel: {
    fontSize: 14,
    color: Colors.cream,
    marginBottom: 8,
  },
  colorOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorButtonSelected: {
    borderColor: Colors.gold,
    borderWidth: 3,
  },
  sizeOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  sizeButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.cocoa,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  sizeButtonSelected: {
    borderColor: Colors.gold,
    backgroundColor: Colors.gold + '20',
  },
  sizeText: {
    fontSize: 14,
    color: Colors.cream,
  },
  sizeTextSelected: {
    color: Colors.gold,
    fontWeight: 'bold',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.gold,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.cocoa,
  },
  featuresSection: {
    padding: 16,
    backgroundColor: Colors.espresso,
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 16,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: Colors.cream,
    marginLeft: 12,
  },
});

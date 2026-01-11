import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Colors } from '../constants/colors';
import { MENU_ITEMS, STORE_LOCATIONS } from '../constants/mockData';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';

export default function MenuScreen() {
  const addToCart = useAppStore((state) => state.addToCart);
  const [selectedStore, setSelectedStore] = useState(STORE_LOCATIONS[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(MENU_ITEMS.map(item => item.category)))];

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (item: any) => {
    addToCart({
      id: `${item.id}-${Date.now()}`,
      item,
      quantity: 1,
      type: 'menu',
    });
  };

  return (
    <View style={styles.container}>
      {/* Store Selector */}
      <View style={styles.storeSelector}>
        <Ionicons name="location" size={20} color={Colors.gold} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storeList}>
          {STORE_LOCATIONS.map((store) => (
            <TouchableOpacity
              key={store.id}
              style={[
                styles.storeChip,
                selectedStore === store.id && styles.storeChipActive,
              ]}
              onPress={() => setSelectedStore(store.id)}
            >
              <Text
                style={[
                  styles.storeChipText,
                  selectedStore === store.id && styles.storeChipTextActive,
                ]}
              >
                {store.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={Colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search menu items..."
          placeholderTextColor={Colors.gray}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Menu Items */}
      <ScrollView style={styles.menuList} showsVerticalScrollIndicator={false}>
        {filteredItems.map((item) => (
          <View key={item.id} style={styles.menuCard}>
            <Image source={{ uri: item.image }} style={styles.menuImage} />
            <View style={styles.menuInfo}>
              <View style={styles.menuHeader}>
                <Text style={styles.menuName}>{item.name}</Text>
                {item.bestSeller && (
                  <View style={styles.bestSellerBadge}>
                    <Ionicons name="star" size={12} color={Colors.cocoa} />
                    <Text style={styles.bestSellerText}>Best Seller</Text>
                  </View>
                )}
              </View>
              <Text style={styles.menuCategory}>{item.category}</Text>
              <Text style={styles.menuDescription} numberOfLines={2}>{item.description}</Text>
              <View style={styles.menuFooter}>
                <View>
                  <Text style={styles.menuPrice}>₹{item.price}</Text>
                  {item.isVeg && (
                    <View style={styles.vegBadge}>
                      <View style={styles.vegDot} />
                      <Text style={styles.vegText}>Veg</Text>
                    </View>
                  )}
                </View>
                <TouchableOpacity
                  style={styles.addToCartButton}
                  onPress={() => handleAddToCart(item)}
                >
                  <Ionicons name="add" size={20} color={Colors.cocoa} />
                  <Text style={styles.addToCartText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cocoa,
  },
  storeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: Colors.espresso,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gold + '20',
  },
  storeList: {
    marginLeft: 12,
  },
  storeChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.cocoa,
    marginRight: 8,
  },
  storeChipActive: {
    backgroundColor: Colors.gold,
  },
  storeChipText: {
    color: Colors.cream,
    fontSize: 14,
  },
  storeChipTextActive: {
    color: Colors.cocoa,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.gold + '30',
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: Colors.cream,
  },
  categoryScroll: {
    maxHeight: 50,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  categoryChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.espresso,
    marginRight: 8,
    borderWidth: 1,
    borderColor: Colors.gold + '30',
  },
  categoryChipActive: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  categoryText: {
    color: Colors.cream,
    fontSize: 14,
  },
  categoryTextActive: {
    color: Colors.cocoa,
    fontWeight: 'bold',
  },
  menuList: {
    flex: 1,
    padding: 16,
  },
  menuCard: {
    flexDirection: 'row',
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
  menuImage: {
    width: 120,
    height: 140,
  },
  menuInfo: {
    flex: 1,
    padding: 12,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  menuName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.cream,
    flex: 1,
  },
  bestSellerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gold,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 8,
  },
  bestSellerText: {
    fontSize: 10,
    color: Colors.cocoa,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  menuCategory: {
    fontSize: 12,
    color: Colors.gold,
    marginBottom: 4,
  },
  menuDescription: {
    fontSize: 12,
    color: Colors.lightGray,
    marginBottom: 8,
  },
  menuFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  menuPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  vegBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  vegDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.success,
    marginRight: 4,
  },
  vegText: {
    fontSize: 10,
    color: Colors.success,
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gold,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addToCartText: {
    color: Colors.cocoa,
    fontWeight: 'bold',
    marginLeft: 4,
  },
});
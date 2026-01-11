import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Colors } from '../constants/colors';
import { MENU_ITEMS, MERCHANDISE_ITEMS, STORE_LOCATIONS } from '../constants/mockData';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const addToCart = useAppStore((state) => state.addToCart);

  const bestSellers = MENU_ITEMS.filter(item => item.bestSeller);
  const featuredMerch = MERCHANDISE_ITEMS.slice(0, 3);

  const handleAddToCart = (item: any) => {
    addToCart({
      id: `${item.id}-${Date.now()}`,
      item,
      quantity: 1,
      type: 'menu',
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Image
          source={{ uri: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg' }}
          style={styles.heroImage}
        />
        <LinearGradient
          colors={['rgba(20,11,7,0.8)', 'rgba(20,11,7,0.4)', 'transparent']}
          style={styles.heroOverlay}
        >
          <Image
            source={{ uri: 'https://static.readdy.ai/image/c29edacca067a2656a59b8bffb55959b/58173bd4aaca9535730e3278a9605bbf.png' }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.heroTitle}>The Chocolate Room</Text>
          <Text style={styles.heroSubtitle}>Where Passion Meets Perfection</Text>
          <Text style={styles.heroDescription}>
            Crafting moments of indulgence since 2024. Experience the finest chocolates and desserts.
          </Text>
        </LinearGradient>
      </View>

      {/* Best Sellers */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Best Sellers</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/menu')}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
          {bestSellers.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.cardDescription} numberOfLines={2}>{item.description}</Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.price}>₹{item.price}</Text>
                  <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => handleAddToCart(item)}
                  >
                    <Ionicons name="add" size={20} color={Colors.cocoa} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Featured Merchandise */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Merchandise</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/merchandise')}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel}>
          {featuredMerch.map((item) => (
            <View key={item.id} style={styles.merchCard}>
              <Image source={{ uri: item.image }} style={styles.merchImage} />
              <View style={styles.merchContent}>
                <Text style={styles.merchTitle}>{item.name}</Text>
                <Text style={styles.merchPrice}>₹{item.price}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Store Locations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Locations</Text>
        {STORE_LOCATIONS.map((store) => (
          <View key={store.id} style={styles.storeCard}>
            <Image source={{ uri: store.image }} style={styles.storeImage} />
            <View style={styles.storeInfo}>
              <Text style={styles.storeName}>{store.name}</Text>
              <Text style={styles.storeAddress}>{store.address}</Text>
              <View style={styles.storeDetails}>
                <Ionicons name="call" size={16} color={Colors.gold} />
                <Text style={styles.storePhone}>{store.phone}</Text>
              </View>
              <View style={styles.storeDetails}>
                <Ionicons name="time" size={16} color={Colors.gold} />
                <Text style={styles.storeHours}>{store.hours}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* The Craft */}
      <View style={[styles.section, styles.craftSection]}>
        <Text style={styles.sectionTitle}>The Craft</Text>
        <Image
          source={{ uri: 'https://images.pexels.com/photos/65882/chocolate-dark-coffee-confiserie-65882.jpeg' }}
          style={styles.craftImage}
        />
        <Text style={styles.craftText}>
          Every chocolate, every dessert, every moment at The Chocolate Room is crafted with
          passion, precision, and the finest ingredients. From bean to bar, from kitchen to
          your table, we ensure excellence in every bite.
        </Text>
        <Text style={styles.craftText}>
          Our master chocolatiers bring years of expertise, blending traditional techniques
          with modern innovation to create unforgettable experiences.
        </Text>
      </View>

      {/* Social Wall */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Follow Us</Text>
        <View style={styles.socialGrid}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg' }}
            style={styles.socialImage}
          />
          <Image
            source={{ uri: 'https://images.pexels.com/photos/775579/pexels-photo-775579.jpeg' }}
            style={styles.socialImage}
          />
          <Image
            source={{ uri: 'https://images.pexels.com/photos/264985/pexels-photo-264985.jpeg' }}
            style={styles.socialImage}
          />
          <Image
            source={{ uri: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg' }}
            style={styles.socialImage}
          />
        </View>
        <View style={styles.socialButtons}>
          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-instagram" size={24} color={Colors.gold} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-facebook" size={24} color={Colors.gold} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialButton}>
            <Ionicons name="logo-twitter" size={24} color={Colors.gold} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Crafting moments of indulgence since 2024.
        </Text>
        <Text style={styles.footerText}>
          Where passion meets perfection in every bite.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cocoa,
  },
  hero: {
    height: 400,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 18,
    color: Colors.gold,
    marginBottom: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  heroDescription: {
    fontSize: 14,
    color: Colors.cream,
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  viewAll: {
    fontSize: 14,
    color: Colors.gold,
  },
  carousel: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  card: {
    width: width * 0.7,
    backgroundColor: Colors.espresso,
    borderRadius: 16,
    marginRight: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: Colors.lightGray,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  addButton: {
    backgroundColor: Colors.gold,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  merchCard: {
    width: width * 0.5,
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    marginRight: 16,
    overflow: 'hidden',
  },
  merchImage: {
    width: '100%',
    height: 150,
  },
  merchContent: {
    padding: 12,
  },
  merchTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 4,
  },
  merchPrice: {
    fontSize: 16,
    color: Colors.gold,
  },
  storeCard: {
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  storeImage: {
    width: 120,
    height: 120,
  },
  storeInfo: {
    flex: 1,
    padding: 12,
  },
  storeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 4,
  },
  storeAddress: {
    fontSize: 12,
    color: Colors.cream,
    marginBottom: 8,
  },
  storeDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  storePhone: {
    fontSize: 12,
    color: Colors.lightGray,
    marginLeft: 4,
  },
  storeHours: {
    fontSize: 12,
    color: Colors.lightGray,
    marginLeft: 4,
  },
  craftSection: {
    backgroundColor: Colors.espresso,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  craftImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  craftText: {
    fontSize: 14,
    color: Colors.cream,
    lineHeight: 22,
    marginBottom: 12,
  },
  socialGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  socialImage: {
    width: (width - 48) / 2,
    height: 150,
    borderRadius: 12,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.espresso,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    padding: 24,
    backgroundColor: Colors.gold,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: Colors.cocoa,
    textAlign: 'center',
    marginBottom: 4,
  },
});

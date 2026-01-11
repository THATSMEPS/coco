import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import Modal from 'react-native-modal';
import { Colors } from '../constants/colors';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CartDrawer() {
  const router = useRouter();
  const cartVisible = useAppStore((state) => state.cartVisible);
  const setCartVisible = useAppStore((state) => state.setCartVisible);
  const cart = useAppStore((state) => state.cart);
  const updateQuantity = useAppStore((state) => state.updateQuantity);
  const removeFromCart = useAppStore((state) => state.removeFromCart);
  const cartTotal = useAppStore((state) => state.cartTotal);

  const subtotal = cartTotal();
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  const handleCheckout = () => {
    setCartVisible(false);
    router.push('/screens/checkout');
  };

  return (
    <Modal
      isVisible={cartVisible}
      onBackdropPress={() => setCartVisible(false)}
      onSwipeComplete={() => setCartVisible(false)}
      swipeDirection="right"
      style={styles.modal}
      animationIn="slideInRight"
      animationOut="slideOutRight"
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Your Cart</Text>
          <TouchableOpacity onPress={() => setCartVisible(false)}>
            <Ionicons name="close" size={28} color={Colors.cream} />
          </TouchableOpacity>
        </View>

        {/* Cart Items */}
        <ScrollView style={styles.itemList} showsVerticalScrollIndicator={false}>
          {cart.length === 0 ? (
            <View style={styles.emptyCart}>
              <Ionicons name="cart-outline" size={64} color={Colors.gray} />
              <Text style={styles.emptyText}>Your cart is empty</Text>
              <Text style={styles.emptySubtext}>Add some delicious items!</Text>
            </View>
          ) : (
            cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Image
                  source={{ uri: 'image' in item.item ? item.item.image : '' }}
                  style={styles.itemImage}
                />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {'name' in item.item ? item.item.name : ''}
                  </Text>
                  {item.selectedColor && (
                    <View style={styles.optionRow}>
                      <View style={[styles.colorDot, { backgroundColor: item.selectedColor }]} />
                    </View>
                  )}
                  {item.selectedSize && (
                    <Text style={styles.optionText}>Size: {item.selectedSize}</Text>
                  )}
                  <Text style={styles.itemPrice}>
                    ₹{'price' in item.item ? item.item.price : 0}
                  </Text>
                </View>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Ionicons name="remove" size={16} color={Colors.cream} />
                  </TouchableOpacity>
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Ionicons name="add" size={16} color={Colors.cream} />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Ionicons name="trash" size={20} color={Colors.error} />
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>

        {/* Total Section */}
        {cart.length > 0 && (
          <View style={styles.totalSection}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Subtotal:</Text>
              <Text style={styles.totalValue}>₹{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Tax (5%):</Text>
              <Text style={styles.totalValue}>₹{tax.toFixed(2)}</Text>
            </View>
            <View style={[styles.totalRow, styles.grandTotal]}>
              <Text style={styles.grandTotalLabel}>Total:</Text>
              <Text style={styles.grandTotalValue}>₹{total.toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
              <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
              <Ionicons name="arrow-forward" size={20} color={Colors.cocoa} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  container: {
    width: '85%',
    height: '100%',
    backgroundColor: Colors.cocoa,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gold + '30',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  itemList: {
    flex: 1,
    padding: 16,
  },
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: Colors.cream,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 8,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 4,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.cream,
  },
  optionText: {
    fontSize: 12,
    color: Colors.lightGray,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    color: Colors.gold,
    fontWeight: 'bold',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 16,
    color: Colors.cream,
    marginHorizontal: 12,
    fontWeight: 'bold',
  },
  removeButton: {
    padding: 8,
  },
  totalSection: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.gold + '30',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 14,
    color: Colors.cream,
  },
  totalValue: {
    fontSize: 14,
    color: Colors.cream,
  },
  grandTotal: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.gold + '30',
  },
  grandTotalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  grandTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  checkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.gold,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    gap: 8,
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.cocoa,
  },
});
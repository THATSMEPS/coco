import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Animated,
} from 'react-native';
import { Colors } from '../constants/colors';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function CheckoutScreen() {
  const router = useRouter();
  const cart = useAppStore((state) => state.cart);
  const cartTotal = useAppStore((state) => state.cartTotal);
  const clearCart = useAppStore((state) => state.clearCart);
  const setCurrentOrder = useAppStore((state) => state.setCurrentOrder);
  const updateLoyaltyPoints = useAppStore((state) => state.updateLoyaltyPoints);

  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [tableNumber, setTableNumber] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentProgress] = useState(new Animated.Value(0));

  const subtotal = cartTotal();
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    if (orderType === 'dine-in' && !tableNumber.trim()) {
      Alert.alert('Error', 'Please enter your table number');
      return;
    }

    setIsProcessing(true);
    
    // Mock payment processing animation
    Animated.timing(paymentProgress, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start(() => {
      // Create order
      const order = {
        id: `ord-${Date.now()}`,
        items: cart,
        total,
        orderType,
        tableNumber: orderType === 'dine-in' ? tableNumber : undefined,
        specialInstructions,
        status: 1,
        timestamp: new Date(),
        estimatedTime: 20 + Math.floor(Math.random() * 10),
      };

      setCurrentOrder(order);
      clearCart();
      
      // Add loyalty points (10 points per ₹100)
      const pointsEarned = Math.floor(total / 100) * 10;
      updateLoyaltyPoints(pointsEarned);

      setIsProcessing(false);
      
      Alert.alert(
        'Order Placed Successfully! 🎉',
        `Your order has been placed.\nOrder ID: ${order.id.slice(0, 8).toUpperCase()}\n\nYou earned ${pointsEarned} loyalty points!`,
        [
          {
            text: 'Track Order',
            onPress: () => router.replace('/(tabs)'),
          },
        ]
      );
    });
  };

  const progressWidth = paymentProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={64} color={Colors.gray} />
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <TouchableOpacity
          style={styles.shopButton}
          onPress={() => router.replace('/(tabs)/menu')}
        >
          <Text style={styles.shopButtonText}>Browse Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Order Type */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Type</Text>
        <View style={styles.orderTypeContainer}>
          <TouchableOpacity
            style={[
              styles.orderTypeButton,
              orderType === 'dine-in' && styles.orderTypeButtonActive,
            ]}
            onPress={() => setOrderType('dine-in')}
          >
            <Ionicons
              name="restaurant"
              size={24}
              color={orderType === 'dine-in' ? Colors.cocoa : Colors.gold}
            />
            <Text
              style={[
                styles.orderTypeText,
                orderType === 'dine-in' && styles.orderTypeTextActive,
              ]}
            >
              Dine-In
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.orderTypeButton,
              orderType === 'takeaway' && styles.orderTypeButtonActive,
            ]}
            onPress={() => setOrderType('takeaway')}
          >
            <Ionicons
              name="bag-handle"
              size={24}
              color={orderType === 'takeaway' ? Colors.cocoa : Colors.gold}
            />
            <Text
              style={[
                styles.orderTypeText,
                orderType === 'takeaway' && styles.orderTypeTextActive,
              ]}
            >
              Takeaway
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Table Number (if dine-in) */}
      {orderType === 'dine-in' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Table Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your table number"
            placeholderTextColor={Colors.gray}
            value={tableNumber}
            onChangeText={setTableNumber}
            keyboardType="number-pad"
          />
        </View>
      )}

      {/* Special Instructions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Special Instructions (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Any special requests?"
          placeholderTextColor={Colors.gray}
          value={specialInstructions}
          onChangeText={setSpecialInstructions}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />
      </View>

      {/* Order Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        <View style={styles.summaryCard}>
          {cart.map((item, index) => (
            <View key={item.id} style={styles.summaryItem}>
              <Text style={styles.summaryItemName}>
                {item.quantity}x {'name' in item.item ? item.item.name : ''}
              </Text>
              <Text style={styles.summaryItemPrice}>
                ₹{('price' in item.item ? item.item.price * item.quantity : 0).toFixed(2)}
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Subtotal:</Text>
            <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Tax (5%):</Text>
            <Text style={styles.summaryValue}>₹{tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryItem, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
          </View>
        </View>
      </View>

      {/* Payment Method */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <TouchableOpacity
          style={[
            styles.paymentOption,
            paymentMethod === 'card' && styles.paymentOptionActive,
          ]}
          onPress={() => setPaymentMethod('card')}
        >
          <Ionicons name="card" size={24} color={Colors.gold} />
          <Text style={styles.paymentText}>Credit/Debit Card</Text>
          {paymentMethod === 'card' && (
            <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.paymentOption,
            paymentMethod === 'upi' && styles.paymentOptionActive,
          ]}
          onPress={() => setPaymentMethod('upi')}
        >
          <Ionicons name="phone-portrait" size={24} color={Colors.gold} />
          <Text style={styles.paymentText}>UPI</Text>
          {paymentMethod === 'upi' && (
            <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.paymentOption,
            paymentMethod === 'cash' && styles.paymentOptionActive,
          ]}
          onPress={() => setPaymentMethod('cash')}
        >
          <Ionicons name="cash" size={24} color={Colors.gold} />
          <Text style={styles.paymentText}>Pay at Counter</Text>
          {paymentMethod === 'cash' && (
            <Ionicons name="checkmark-circle" size={24} color={Colors.gold} />
          )}
        </TouchableOpacity>
      </View>

      {/* Place Order Button */}
      <View style={styles.section}>
        <TouchableOpacity
          style={[styles.placeOrderButton, isProcessing && styles.processingButton]}
          onPress={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <View style={styles.processingContainer}>
                <Text style={styles.placeOrderText}>Processing Payment...</Text>
                <View style={styles.progressBar}>
                  <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
                </View>
              </View>
            </>
          ) : (
            <>
              <Ionicons name="checkmark-circle" size={24} color={Colors.cocoa} />
              <Text style={styles.placeOrderText}>Place Order - ₹{total.toFixed(2)}</Text>
            </>
          )}
        </TouchableOpacity>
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
  emptyContainer: {
    flex: 1,
    backgroundColor: Colors.cocoa,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    color: Colors.cream,
    marginTop: 16,
    marginBottom: 24,
  },
  shopButton: {
    backgroundColor: Colors.gold,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
  },
  shopButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.cocoa,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 12,
  },
  orderTypeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  orderTypeButton: {
    flex: 1,
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  orderTypeButtonActive: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  orderTypeText: {
    fontSize: 16,
    color: Colors.gold,
    marginTop: 8,
    fontWeight: 'bold',
  },
  orderTypeTextActive: {
    color: Colors.cocoa,
  },
  input: {
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.cream,
    borderWidth: 1,
    borderColor: Colors.gold + '30',
  },
  textArea: {
    height: 80,
  },
  summaryCard: {
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryItemName: {
    fontSize: 14,
    color: Colors.cream,
    flex: 1,
  },
  summaryItemPrice: {
    fontSize: 14,
    color: Colors.gold,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.gold + '30',
    marginVertical: 12,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.lightGray,
  },
  summaryValue: {
    fontSize: 14,
    color: Colors.cream,
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.gold + '30',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.espresso,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paymentOptionActive: {
    borderColor: Colors.gold,
  },
  paymentText: {
    flex: 1,
    fontSize: 16,
    color: Colors.cream,
    marginLeft: 16,
  },
  placeOrderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.gold,
    padding: 18,
    borderRadius: 12,
    gap: 8,
  },
  processingButton: {
    backgroundColor: Colors.espresso,
  },
  processingContainer: {
    width: '100%',
  },
  placeOrderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.cocoa,
    textAlign: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: Colors.cocoa,
    borderRadius: 2,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gold,
  },
});

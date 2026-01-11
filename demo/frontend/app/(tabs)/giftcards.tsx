import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Colors } from '../constants/colors';
import { GIFT_CARD_THEMES, GIFT_CARD_AMOUNTS } from '../constants/mockData';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function GiftCardsScreen() {
  const addGiftCard = useAppStore((state) => state.addGiftCard);
  const giftCards = useAppStore((state) => state.giftCards);
  
  const [selectedTheme, setSelectedTheme] = useState(GIFT_CARD_THEMES[0]);
  const [selectedAmount, setSelectedAmount] = useState(1000);
  const [message, setMessage] = useState('');
  const [recipientName, setRecipientName] = useState('');

  const handlePurchase = () => {
    if (!recipientName.trim()) {
      Alert.alert('Error', 'Please enter recipient name');
      return;
    }

    const giftCard = {
      id: `gc-${Date.now()}`,
      theme: selectedTheme.id,
      amount: selectedAmount,
      message,
      recipientName,
      purchaseDate: new Date(),
      code: `GC${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
    };

    addGiftCard(giftCard);
    
    // Mock payment success
    Alert.alert(
      'Success!',
      `Gift card of ₹${selectedAmount} purchased successfully!\nCode: ${giftCard.code}`,
      [
        {
          text: 'OK',
          onPress: () => {
            setRecipientName('');
            setMessage('');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Gift Cards</Text>
        <Text style={styles.subtitle}>Share the joy of chocolate</Text>
      </View>

      {/* Card Preview */}
      <View style={styles.previewSection}>
        <LinearGradient
          colors={selectedTheme.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardPreview}
        >
          <Text style={styles.cardIcon}>{selectedTheme.icon}</Text>
          <Text style={styles.cardTitle}>The Chocolate Room</Text>
          <Text style={styles.cardAmount}>₹{selectedAmount}</Text>
          <Text style={styles.cardTheme}>{selectedTheme.name} Special</Text>
        </LinearGradient>
      </View>

      {/* Theme Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Theme</Text>
        <View style={styles.themeGrid}>
          {GIFT_CARD_THEMES.map((theme) => (
            <TouchableOpacity
              key={theme.id}
              style={[
                styles.themeCard,
                selectedTheme.id === theme.id && styles.themeCardActive,
              ]}
              onPress={() => setSelectedTheme(theme)}
            >
              <Text style={styles.themeIcon}>{theme.icon}</Text>
              <Text style={styles.themeName}>{theme.name}</Text>
              {selectedTheme.id === theme.id && (
                <Ionicons name="checkmark-circle" size={24} color={Colors.gold} style={styles.checkIcon} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Amount Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Amount</Text>
        <View style={styles.amountGrid}>
          {GIFT_CARD_AMOUNTS.map((amount) => (
            <TouchableOpacity
              key={amount}
              style={[
                styles.amountCard,
                selectedAmount === amount && styles.amountCardActive,
              ]}
              onPress={() => setSelectedAmount(amount)}
            >
              <Text
                style={[
                  styles.amountText,
                  selectedAmount === amount && styles.amountTextActive,
                ]}
              >
                ₹{amount}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recipient Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recipient Details</Text>
        <TextInput
          style={styles.input}
          placeholder="Recipient Name"
          placeholderTextColor={Colors.gray}
          value={recipientName}
          onChangeText={setRecipientName}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Add a personal message (optional)"
          placeholderTextColor={Colors.gray}
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Purchase Button */}
      <TouchableOpacity style={styles.purchaseButton} onPress={handlePurchase}>
        <Ionicons name="gift" size={20} color={Colors.cocoa} />
        <Text style={styles.purchaseButtonText}>Purchase Gift Card</Text>
      </TouchableOpacity>

      {/* Benefits */}
      <View style={styles.benefitsSection}>
        <Text style={styles.sectionTitle}>Gift Card Benefits</Text>
        {[
          'Valid at all The Chocolate Room locations',
          'No expiration date',
          'Can be used multiple times',
          'Transferable to others',
          'Digital and physical options available',
        ].map((benefit, index) => (
          <View key={index} style={styles.benefitRow}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.gold} />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>

      {/* Purchase History */}
      {giftCards.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Gift Cards</Text>
          {giftCards.map((card) => (
            <View key={card.id} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyTheme}>
                  {GIFT_CARD_THEMES.find(t => t.id === card.theme)?.icon} {GIFT_CARD_THEMES.find(t => t.id === card.theme)?.name}
                </Text>
                <Text style={styles.historyAmount}>₹{card.amount}</Text>
              </View>
              <Text style={styles.historyRecipient}>To: {card.recipientName}</Text>
              <Text style={styles.historyCode}>Code: {card.code}</Text>
              <Text style={styles.historyDate}>
                {new Date(card.purchaseDate).toLocaleDateString()}
              </Text>
            </View>
          ))}
        </View>
      )}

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
    fontStyle: 'italic',
  },
  previewSection: {
    padding: 24,
    alignItems: 'center',
  },
  cardPreview: {
    width: '100%',
    aspectRatio: 1.6,
    borderRadius: 16,
    padding: 24,
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardIcon: {
    fontSize: 40,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.cocoa,
  },
  cardAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.cocoa,
  },
  cardTheme: {
    fontSize: 14,
    color: Colors.espresso,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 16,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  themeCard: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  themeCardActive: {
    borderColor: Colors.gold,
  },
  themeIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  themeName: {
    fontSize: 14,
    color: Colors.cream,
  },
  checkIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  amountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amountCard: {
    flex: 1,
    minWidth: '22%',
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  amountCardActive: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.cream,
  },
  amountTextActive: {
    color: Colors.cocoa,
  },
  input: {
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.cream,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.gold + '30',
  },
  textArea: {
    height: 100,
  },
  purchaseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.gold,
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  purchaseButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.cocoa,
  },
  benefitsSection: {
    padding: 16,
    marginTop: 24,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitText: {
    fontSize: 14,
    color: Colors.cream,
    marginLeft: 12,
  },
  historyCard: {
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  historyTheme: {
    fontSize: 16,
    color: Colors.gold,
    fontWeight: 'bold',
  },
  historyAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  historyRecipient: {
    fontSize: 14,
    color: Colors.cream,
    marginBottom: 4,
  },
  historyCode: {
    fontSize: 12,
    color: Colors.lightGray,
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    color: Colors.gray,
  },
});
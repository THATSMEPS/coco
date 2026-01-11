import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors } from '../constants/colors';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoyaltyScreen() {
  const user = useAppStore((state) => state.user);
  const orderHistory = useAppStore((state) => state.orderHistory);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Platinum': return '#E5E4E2';
      case 'Gold': return Colors.gold;
      case 'Silver': return '#C0C0C0';
      default: return '#CD7F32';
    }
  };

  const getTierBenefits = (tier: string) => {
    const benefits = {
      Bronze: [
        'Earn 5 points per ₹100 spent',
        '5% birthday discount',
        'Early access to new menu items',
      ],
      Silver: [
        'Earn 7 points per ₹100 spent',
        '10% birthday discount',
        'Free dessert on birthday',
        'Priority seating',
      ],
      Gold: [
        'Earn 10 points per ₹100 spent',
        '15% birthday discount',
        'Free dessert + drink on birthday',
        'Priority seating & reservations',
        'Exclusive tasting events',
      ],
      Platinum: [
        'Earn 15 points per ₹100 spent',
        '20% birthday discount',
        'Complimentary birthday celebration',
        'VIP lounge access',
        'Exclusive tasting events',
        'Personal chocolate consultant',
      ],
    };
    return benefits[tier as keyof typeof benefits] || benefits.Bronze;
  };

  const mockTransactions = [
    { id: '1', type: 'earned', points: 50, description: 'Purchase at Connaught Place', date: '2024-01-20' },
    { id: '2', type: 'earned', points: 75, description: 'Birthday bonus', date: '2024-01-15' },
    { id: '3', type: 'redeemed', points: -100, description: 'Redeemed for Lava Cake', date: '2024-01-10' },
    { id: '4', type: 'earned', points: 120, description: 'Purchase at Cyber Hub', date: '2024-01-05' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Loyalty Card */}
      <View style={styles.cardSection}>
        <LinearGradient
          colors={[Colors.espresso, Colors.cocoa]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.loyaltyCard}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Loyalty Member</Text>
            <Ionicons name="star" size={32} color={getTierColor(user?.tier || 'Bronze')} />
          </View>
          
          <Text style={styles.userName}>{user?.name}</Text>
          
          <View style={styles.pointsSection}>
            <View>
              <Text style={styles.pointsLabel}>Available Points</Text>
              <Text style={styles.pointsValue}>{user?.loyaltyPoints}</Text>
            </View>
            <View style={[styles.tierBadge, { backgroundColor: getTierColor(user?.tier || 'Bronze') + '20' }]}>
              <Text style={[styles.tierText, { color: getTierColor(user?.tier || 'Bronze') }]}>
                {user?.tier}
              </Text>
            </View>
          </View>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '70%', backgroundColor: getTierColor(user?.tier || 'Bronze') }]} />
            </View>
            <Text style={styles.progressText}>150 points to next tier</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Rewards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Rewards</Text>
        <View style={styles.rewardCard}>
          <View style={styles.rewardIcon}>
            <Ionicons name="ice-cream" size={32} color={Colors.gold} />
          </View>
          <View style={styles.rewardInfo}>
            <Text style={styles.rewardName}>Free Dessert</Text>
            <Text style={styles.rewardPoints}>200 points</Text>
          </View>
          <View style={styles.rewardAction}>
            <Text style={styles.rewardStatus}>150 more</Text>
          </View>
        </View>
        
        <View style={styles.rewardCard}>
          <View style={styles.rewardIcon}>
            <Ionicons name="cafe" size={32} color={Colors.gold} />
          </View>
          <View style={styles.rewardInfo}>
            <Text style={styles.rewardName}>Free Beverage</Text>
            <Text style={styles.rewardPoints}>150 points</Text>
          </View>
          <View style={styles.rewardAction}>
            <Text style={styles.rewardStatus}>100 more</Text>
          </View>
        </View>
        
        <View style={styles.rewardCard}>
          <View style={styles.rewardIcon}>
            <Ionicons name="gift" size={32} color={Colors.gold} />
          </View>
          <View style={styles.rewardInfo}>
            <Text style={styles.rewardName}>10% Discount</Text>
            <Text style={styles.rewardPoints}>100 points</Text>
          </View>
          <View style={[styles.rewardAction, styles.rewardActionAvailable]}>
            <Text style={styles.rewardAvailable}>Redeem</Text>
          </View>
        </View>
      </View>

      {/* Tier Benefits */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your {user?.tier} Benefits</Text>
        {getTierBenefits(user?.tier || 'Bronze').map((benefit, index) => (
          <View key={index} style={styles.benefitRow}>
            <Ionicons name="checkmark-circle" size={20} color={getTierColor(user?.tier || 'Bronze')} />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>

      {/* Transaction History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Points History</Text>
        {mockTransactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionLeft}>
              <View style={[
                styles.transactionIcon,
                { backgroundColor: transaction.type === 'earned' ? Colors.success + '20' : Colors.error + '20' }
              ]}>
                <Ionicons 
                  name={transaction.type === 'earned' ? 'arrow-down' : 'arrow-up'} 
                  size={20} 
                  color={transaction.type === 'earned' ? Colors.success : Colors.error} 
                />
              </View>
              <View>
                <Text style={styles.transactionDescription}>{transaction.description}</Text>
                <Text style={styles.transactionDate}>{transaction.date}</Text>
              </View>
            </View>
            <Text style={[
              styles.transactionPoints,
              { color: transaction.type === 'earned' ? Colors.success : Colors.error }
            ]}>
              {transaction.points > 0 ? '+' : ''}{transaction.points}
            </Text>
          </View>
        ))}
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
  cardSection: {
    padding: 24,
  },
  loyaltyCard: {
    borderRadius: 20,
    padding: 24,
    elevation: 8,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    color: Colors.cream,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 24,
  },
  pointsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  pointsLabel: {
    fontSize: 12,
    color: Colors.lightGray,
    marginBottom: 4,
  },
  pointsValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  tierBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tierText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressContainer: {
    marginTop: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.cocoa,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
  },
  progressText: {
    fontSize: 12,
    color: Colors.lightGray,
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
  rewardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  rewardIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.cocoa,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.cream,
    marginBottom: 4,
  },
  rewardPoints: {
    fontSize: 12,
    color: Colors.lightGray,
  },
  rewardAction: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.cocoa,
  },
  rewardActionAvailable: {
    backgroundColor: Colors.gold,
  },
  rewardStatus: {
    fontSize: 12,
    color: Colors.cream,
  },
  rewardAvailable: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.cocoa,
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
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.espresso,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDescription: {
    fontSize: 14,
    color: Colors.cream,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: Colors.gray,
  },
  transactionPoints: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
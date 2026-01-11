import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import Modal from 'react-native-modal';
import { Colors } from '../constants/colors';
import { useAppStore } from '../store';
import { Ionicons } from '@expo/vector-icons';
import { ORDER_STATUSES } from '../constants/mockData';

export default function OrderTrackingModal() {
  const currentOrder = useAppStore((state) => state.currentOrder);
  const updateOrderStatus = useAppStore((state) => state.updateOrderStatus);
  const completeOrder = useAppStore((state) => state.completeOrder);
  const [isVisible, setIsVisible] = useState(false);
  const [progress] = useState(new Animated.Value(0));

  useEffect(() => {
    if (currentOrder) {
      setIsVisible(true);
      // Auto-progress through statuses (mock simulation)
      const timer = setInterval(() => {
        if (currentOrder.status < ORDER_STATUSES.length) {
          updateOrderStatus(currentOrder.status + 1);
          Animated.timing(progress, {
            toValue: (currentOrder.status + 1) / ORDER_STATUSES.length,
            duration: 1000,
            useNativeDriver: false,
          }).start();
        } else {
          clearInterval(timer);
          setTimeout(() => {
            completeOrder();
            setIsVisible(false);
          }, 2000);
        }
      }, 5000); // Progress every 5 seconds

      return () => clearInterval(timer);
    } else {
      setIsVisible(false);
    }
  }, [currentOrder]);

  if (!currentOrder) return null;

  const progressPercentage = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={() => setIsVisible(false)}
      style={styles.modal}
      animationIn="slideInUp"
      animationOut="slideOutDown"
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Order Tracking</Text>
            <Text style={styles.orderId}>Order #{currentOrder.id.slice(0, 8).toUpperCase()}</Text>
          </View>
          <TouchableOpacity onPress={() => setIsVisible(false)}>
            <Ionicons name="close" size={28} color={Colors.cream} />
          </TouchableOpacity>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View style={[styles.progressFill, { width: progressPercentage }]} />
          </View>
          <Text style={styles.progressText}>
            {ORDER_STATUSES[currentOrder.status - 1]?.description || 'Processing...'}
          </Text>
        </View>

        {/* Status Timeline */}
        <View style={styles.timeline}>
          {ORDER_STATUSES.map((status, index) => {
            const isCompleted = index < currentOrder.status;
            const isCurrent = index === currentOrder.status - 1;
            return (
              <View key={status.id} style={styles.statusItem}>
                <View style={styles.statusLeft}>
                  <View
                    style={[
                      styles.statusDot,
                      isCompleted && styles.statusDotCompleted,
                      isCurrent && styles.statusDotCurrent,
                    ]}
                  >
                    {isCompleted ? (
                      <Ionicons name="checkmark" size={20} color={Colors.cocoa} />
                    ) : (
                      <Text style={styles.statusIcon}>{status.icon}</Text>
                    )}
                  </View>
                  {index < ORDER_STATUSES.length - 1 && (
                    <View
                      style={[
                        styles.statusLine,
                        isCompleted && styles.statusLineCompleted,
                      ]}
                    />
                  )}
                </View>
                <View style={styles.statusRight}>
                  <Text
                    style={[
                      styles.statusName,
                      (isCompleted || isCurrent) && styles.statusNameActive,
                    ]}
                  >
                    {status.name}
                  </Text>
                  <Text style={styles.statusDescription}>{status.description}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Order Details */}
        <View style={styles.orderDetails}>
          <Text style={styles.detailsTitle}>Order Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Order Type:</Text>
            <Text style={styles.detailValue}>{currentOrder.orderType.toUpperCase()}</Text>
          </View>
          {currentOrder.tableNumber && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Table:</Text>
              <Text style={styles.detailValue}>{currentOrder.tableNumber}</Text>
            </View>
          )}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Items:</Text>
            <Text style={styles.detailValue}>{currentOrder.items.length}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Total:</Text>
            <Text style={styles.detailValueBold}>₹{currentOrder.total.toFixed(2)}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Estimated Time:</Text>
            <Text style={styles.detailValue}>{currentOrder.estimatedTime} mins</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: Colors.cocoa,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gold + '30',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.gold,
  },
  orderId: {
    fontSize: 14,
    color: Colors.lightGray,
    marginTop: 4,
  },
  progressContainer: {
    padding: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.espresso,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gold,
  },
  progressText: {
    fontSize: 14,
    color: Colors.cream,
    textAlign: 'center',
  },
  timeline: {
    padding: 20,
  },
  statusItem: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  statusLeft: {
    alignItems: 'center',
    marginRight: 16,
  },
  statusDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.espresso,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.gray,
  },
  statusDotCompleted: {
    backgroundColor: Colors.gold,
    borderColor: Colors.gold,
  },
  statusDotCurrent: {
    borderColor: Colors.gold,
    backgroundColor: Colors.espresso,
  },
  statusIcon: {
    fontSize: 20,
  },
  statusLine: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.gray,
    marginTop: 4,
  },
  statusLineCompleted: {
    backgroundColor: Colors.gold,
  },
  statusRight: {
    flex: 1,
    paddingTop: 8,
  },
  statusName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.gray,
    marginBottom: 4,
  },
  statusNameActive: {
    color: Colors.gold,
  },
  statusDescription: {
    fontSize: 12,
    color: Colors.lightGray,
  },
  orderDetails: {
    padding: 20,
    backgroundColor: Colors.espresso,
    marginHorizontal: 20,
    borderRadius: 12,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.gold,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.lightGray,
  },
  detailValue: {
    fontSize: 14,
    color: Colors.cream,
  },
  detailValueBold: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.gold,
  },
});
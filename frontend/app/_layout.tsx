import { Stack } from 'expo-router';
import { Colors } from './constants/colors';
import CartDrawer from './components/CartDrawer';
import OrderTrackingModal from './components/OrderTrackingModal';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from './store';

export default function RootLayout() {
  const currentOrder = useAppStore((state) => state.currentOrder);

  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.cocoa,
          },
          headerTintColor: Colors.cream,
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 20,
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="screens/profile"
          options={{
            title: 'Profile',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="screens/checkout"
          options={{
            title: 'Checkout',
            presentation: 'card',
          }}
        />
      </Stack>
      
      {/* Global Components */}
      <CartDrawer />
      <OrderTrackingModal />
      
      {/* Floating Track Order Button */}
      {currentOrder && (
        <TouchableOpacity
          style={{
            position: 'absolute',
            bottom: 100,
            right: 20,
            backgroundColor: Colors.gold,
            width: 60,
            height: 60,
            borderRadius: 30,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 8,
            shadowColor: Colors.black,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
          }}
          onPress={() => {
            // The modal opens automatically when currentOrder exists
          }}
        >
          <Ionicons name="notifications" size={28} color={Colors.cocoa} />
        </TouchableOpacity>
      )}
    </>
  );
}

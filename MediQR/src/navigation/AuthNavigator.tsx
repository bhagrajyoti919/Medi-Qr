import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import InstructionsScreen from '../screens/Onboarding/InstructionsScreen';
import QRScannerScreen from '../screens/QR/QRScannerScreen';

const Stack = createStackNavigator();

const AuthNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Instructions" component={InstructionsScreen} />
    <Stack.Screen name="QRScanner" component={QRScannerScreen} />
  </Stack.Navigator>
);

export default AuthNavigator;
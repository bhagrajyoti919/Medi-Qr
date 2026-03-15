import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProfileStackNavigator from './ProfileStackNavigator';
import CardScreen from '../screens/Card/CardScreen';
import { Ionicons } from '@expo/vector-icons';

import AIAssistantScreen from '../screens/AI/AIAssistantScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  // Use plain object for styles to avoid potential StyleSheet.create initialization issues
  const styles = {
    aiIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: '#3b53ff',
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      marginBottom: 20,
      borderWidth: 3,
      borderColor: '#fff',
      elevation: 5,
      shadowColor: '#3b53ff',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    aiIconText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '800' as const,
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#27ae60',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600', marginBottom: 5 },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#eee',
          height: 65,
          paddingTop: 5,
        },
        tabBarIcon: ({ color, size }) => {
          let name: any = 'card';
          if (route.name === 'Card') {
            name = 'card';
          } else if (route.name === 'Assistant') {
            name = 'chatbubble-ellipses';
          } else if (route.name === 'Profile') {
            name = 'person-circle';
          }
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Card" component={CardScreen} />
      <Tab.Screen 
        name="Assistant" 
        component={AIAssistantScreen} 
        options={{
          tabBarLabel: '',
          tabBarIcon: () => (
            <View style={styles.aiIconContainer}>
              <Text style={styles.aiIconText}>AI</Text>
            </View>
          )
        }}
      />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
};

export default TabNavigator;

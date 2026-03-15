import React, { useEffect } from 'react';
import { View, Text, Platform } from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import store from './src/store';

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'web') {
      const style = document.createElement('style');
      style.textContent = `
        ::-webkit-scrollbar {
          display: none;
        }
        * {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        body {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `;
      document.head.append(style);
    }
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider style={{ flex: 1, backgroundColor: '#fff' }}>
        <View style={{ flex: 1 }}>
          <NavigationContainer fallback={<Text>Loading...</Text>}>
            <RootNavigator />
          </NavigationContainer>
        </View>
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </Provider>
  );
}
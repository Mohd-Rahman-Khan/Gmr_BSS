import React, { useEffect, useState } from 'react';

import { ActivityIndicator, View } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Dashboard from './src/bss/screens/Dashboard/Dashboard';

import Login from './src/bss/screens/Login/Login';

import ViewDetail from './src/bss/screens/ViewDetail/ViewDetail';

const Stack = createNativeStackNavigator();

function App() {
  const [loading, setLoading] = useState(true);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    try {
      const token = await AsyncStorage.getItem('token');

      setIsLoggedIn(!!token);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isLoggedIn ? (
            <>
              <Stack.Screen name="Dashboard">
                {props => (
                  <Dashboard {...props} onLogout={() => setIsLoggedIn(false)} />
                )}
              </Stack.Screen>

              <Stack.Screen name="ViewDetail" component={ViewDetail} />
            </>
          ) : (
            <Stack.Screen name="Login">
              {props => (
                <Login {...props} onLoginSuccess={() => setIsLoggedIn(true)} />
              )}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;

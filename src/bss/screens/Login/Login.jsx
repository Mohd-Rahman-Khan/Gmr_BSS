import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { postApi, getApi } from '../../services/apiMethods';
import { ENDPOINTS } from '../../services/endpoints';
import { BASE_URL } from '../../services/apiClient';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../constants/colors';

const Login = ({ onLoginSuccess }) => {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleLogin = async () => {
    if (!employeeId || !password) {
      Alert.alert('Validation', 'Please enter Username and Password');
      return;
    }

    try {
      setLoading(true);

      // =========================
      // LOGIN API
      // =========================

      const response = await fetch(BASE_URL + ENDPOINTS.LOGIN, {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },

        body: JSON.stringify({
          username: employeeId,
          password: password,
        }),
      });

      const loginResponse = await response.json();

      console.log('Login Response:', loginResponse);

      // =========================
      // TOKEN
      // =========================

      const token = loginResponse?.token;

      if (token) {
        // SAVE TOKEN
        await AsyncStorage.setItem('token', token);

        // SAVE USER DATA
        await AsyncStorage.setItem('userData', JSON.stringify(loginResponse));

        // =========================
        // PROFILE API
        // =========================

        const profileApi = await fetch(`${BASE_URL}${ENDPOINTS.PROFILE}`, {
          method: 'GET',

          headers: {
            Accept: 'application/json',

            Authorization: `Bearer ${token}`,
          },
        });

        const profileResponse = await profileApi.json();

        console.log('Profile Response:', profileResponse);

        // SAVE PROFILE DATA
        await AsyncStorage.setItem(
          'userProfile',
          JSON.stringify(profileResponse),
        );

        Alert.alert('Success', 'Login Successful');
        onLoginSuccess();
        //navigation.replace('Dashboard');
      } else {
        Alert.alert(
          'Login Failed',
          loginResponse?.message || 'Invalid Credentials',
        );
      }
    } catch (error) {
      console.log('Login Error:', error);

      Alert.alert('Error', 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Login</Text>

      {/* Employee ID */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Employee ID</Text>

        <TextInput
          value={employeeId}
          onChangeText={setEmployeeId}
          placeholder="Enter Username"
          style={styles.input}
        />
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter Password"
          secureTextEntry
          style={styles.input}
        />
      </View>

      {/* Login Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#222',
    marginBottom: 40,
    alignSelf: 'center',
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },

  input: {
    height: 52,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    fontSize: 16,
    color: '#000',
  },

  button: {
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

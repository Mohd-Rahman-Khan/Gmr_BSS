// components/CommonDropdown.js

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { Picker } from '@react-native-picker/picker';

const Dropdown = ({ label, placeholder, value, onChange, options = [] }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.dropdownContainer}>
        <Picker
          selectedValue={value}
          onValueChange={onChange}
          style={styles.dropdown}
        >
          <Picker.Item label={placeholder} value="" />

          {options.map(item => (
            <Picker.Item
              key={item.value}
              label={item.label}
              value={item.value}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};

export default Dropdown;

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#444',
    marginBottom: 8,
  },

  dropdownContainer: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    overflow: 'hidden',
  },

  dropdown: {
    color: '#111',
  },
});

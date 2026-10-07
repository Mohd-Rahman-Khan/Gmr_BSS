// components/CommonDropdown.js

import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';

import { Picker } from '@react-native-picker/picker';

const Dropdown = ({ label, placeholder, value, onChange, options = [] }) => {
  // ==========================================================
  // iOS modal
  // ==========================================================

  const [iosVisible, setIosVisible] = useState(false);

  // Temporary value for iOS
  const [tempValue, setTempValue] = useState(value || '');

  // ==========================================================
  // Selected label
  // ==========================================================

  const selectedOption = options.find(
    item => String(item.value) === String(value),
  );

  const selectedLabel = selectedOption?.label || placeholder;

  // ==========================================================
  // OPEN DROPDOWN
  // ==========================================================

  const handlePress = () => {
    // ========================================================
    // ANDROID
    // ========================================================

    if (Platform.OS === 'android') {
      // Android mein normal Picker already dropdown
      // behavior provide karta hai.
      return;
    }

    // ========================================================
    // iOS
    // ========================================================

    if (options?.length > 0) {
      setTempValue(value || '');

      setIosVisible(true);
    } else {
      alert('List is empty.');
    }
  };

  // ==========================================================
  // iOS DONE
  // ==========================================================

  const handleDone = () => {
    onChange(tempValue);

    setIosVisible(false);
  };

  // ==========================================================
  // iOS CANCEL
  // ==========================================================

  const handleCancel = () => {
    // Original value ko change nahi karna
    setTempValue(value || '');

    setIosVisible(false);
  };

  return (
    <View style={styles.container}>
      {/* ====================================================
          LABEL
      ==================================================== */}

      <Text style={styles.label}>{label}</Text>

      {/* ====================================================
          ANDROID
      ==================================================== */}

      {Platform.OS === 'android' ? (
        <View style={styles.dropdownContainer}>
          <Picker
            selectedValue={value}
            onValueChange={onChange}
            style={styles.dropdown}
          >
            <Picker.Item label={placeholder} value="" />

            {options.map(item => (
              <Picker.Item
                key={String(item.value)}
                label={item.label}
                value={item.value}
              />
            ))}
          </Picker>
        </View>
      ) : (
        /* ==================================================
           iOS
        ================================================== */

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handlePress}
          style={styles.dropdownContainer}
        >
          <View style={styles.iosSelectedContainer}>
            <Text
              numberOfLines={1}
              style={[
                styles.iosSelectedText,
                !selectedOption && styles.placeholderText,
              ]}
            >
              {selectedLabel}
            </Text>

            {/* Arrow */}

            <Text style={styles.arrow}>▼</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* ====================================================
          iOS MODAL
      ==================================================== */}

      {Platform.OS === 'ios' && (
        <Modal
          visible={iosVisible}
          transparent
          animationType="slide"
          onRequestClose={handleCancel}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              {/* ============================================
                  HEADER
              ============================================ */}

              <View style={styles.modalHeader}>
                <TouchableOpacity
                  onPress={handleCancel}
                  hitSlop={{
                    top: 10,
                    bottom: 10,
                    left: 10,
                    right: 10,
                  }}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <Text style={styles.modalTitle}>{label}</Text>

                <TouchableOpacity
                  onPress={handleDone}
                  hitSlop={{
                    top: 10,
                    bottom: 10,
                    left: 10,
                    right: 10,
                  }}
                >
                  <Text style={styles.doneText}>Done</Text>
                </TouchableOpacity>
              </View>

              {/* ============================================
                  iOS PICKER
              ============================================ */}

              <Picker
                selectedValue={tempValue}
                onValueChange={itemValue => {
                  setTempValue(itemValue);
                }}
                style={styles.iosPicker}
              >
                <Picker.Item
                  label={options?.length > 0 ? placeholder : 'List is empty.'}
                  value=""
                />

                {options.map(item => (
                  <Picker.Item
                    key={String(item.value)}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </Picker>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

export default Dropdown;

// ==========================================================
// STYLES
// ==========================================================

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

  // ========================================================
  // Android
  // ========================================================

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

  // ========================================================
  // iOS Selected Field
  // ========================================================

  iosSelectedContainer: {
    minHeight: 55,
    paddingHorizontal: 16,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  iosSelectedText: {
    flex: 1,
    fontSize: 16,
    color: '#111',
  },

  placeholderText: {
    color: '#777',
  },

  arrow: {
    fontSize: 13,
    color: '#666',
    marginLeft: 10,
  },

  // ========================================================
  // iOS Modal
  // ========================================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalContainer: {
    backgroundColor: '#fff',

    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    paddingBottom: 25,
  },

  modalHeader: {
    height: 55,

    paddingHorizontal: 20,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111',
  },

  cancelText: {
    fontSize: 16,
    color: '#666',
  },

  doneText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F59E0B',
  },

  iosPicker: {
    width: '100%',
    height: 220,
  },
});

import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const SearchBar = ({ 
  placeholder = 'Search...', 
  onSearch, 
  onFilterPress,
  value,
  onChangeText,
  showFilter = false
}) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const [searchText, setSearchText] = useState(value || '');

  const handleChangeText = (text) => {
    setSearchText(text);
    onChangeText?.(text);
    onSearch?.(text);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.searchContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          value={value !== undefined ? value : searchText}
          onChangeText={handleChangeText}
          returnKeyType="search"
          onSubmitEditing={() => onSearch?.(searchText)}
        />
        {(value !== undefined ? value : searchText).length > 0 && (
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {
              setSearchText('');
              onChangeText?.('');
              onSearch?.('');
            }}
            style={styles.clearButton}
          >
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
        {showFilter && (
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={onFilterPress}
            style={styles.filterButton}
          >
            <Ionicons name="options-outline" size={20} color={colors.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    height: 50,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
    letterSpacing: 0.1,
  },
  clearButton: {
    padding: 6,
    marginLeft: 6,
    borderRadius: 12,
  },
  filterButton: {
    padding: 6,
    marginLeft: 6,
    borderRadius: 12,
  },
});


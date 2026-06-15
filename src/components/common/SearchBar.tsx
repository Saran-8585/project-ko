import React from 'react';
import { Searchbar } from 'react-native-paper';
import { colors } from '../../constants/colors';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
}

export default function AppSearchBar({ placeholder = 'Search...', value, onChangeText }: SearchBarProps) {
  return (
    <Searchbar
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      style={{
        marginHorizontal: 8,
        marginVertical: 4,
        backgroundColor: colors.surface,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
      }}
      elevation={0}
    />
  );
}

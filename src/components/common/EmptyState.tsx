import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../constants/colors';

interface EmptyStateProps {
  icon: string;
  title: string;
  message?: string;
}

export default function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name={icon} size={48} color={colors.textSecondary} />
      <Text variant="titleMedium" style={styles.title}>{title}</Text>
      {message && <Text variant="bodySmall" style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  title: { color: colors.textSecondary, marginTop: 8, fontWeight: '600' },
  message: { color: colors.textSecondary, textAlign: 'center', marginTop: 4 },
});

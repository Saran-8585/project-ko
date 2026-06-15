import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../constants/colors';

interface LowStockBannerProps {
  items: { product_id: number; product_name: string; quantity: number; threshold: number }[];
}

export default function LowStockBanner({ items }: LowStockBannerProps) {
  if (items.length === 0) return null;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <MaterialCommunityIcons name="alert-circle" size={20} color={colors.error} />
          <Text variant="titleSmall" style={styles.title}>Low Stock Alerts</Text>
        </View>
        {items.slice(0, 5).map((item) => (
          <View key={item.product_id} style={styles.row}>
            <MaterialCommunityIcons name="alert" size={14} color={colors.error} />
            <Text variant="bodySmall" style={styles.itemText}>
              {item.product_name} — {item.quantity} left (threshold: {item.threshold})
            </Text>
          </View>
        ))}
        {items.length > 5 && (
          <Text variant="labelSmall" style={styles.more}>+{items.length - 5} more items</Text>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginTop: 8, backgroundColor: colors.error + '10', borderRadius: 8, borderWidth: 1, borderColor: colors.error + '30' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  title: { fontWeight: '600', color: colors.error },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 3 },
  itemText: { color: colors.textPrimary, flex: 1 },
  more: { color: colors.textSecondary, marginTop: 4 },
});

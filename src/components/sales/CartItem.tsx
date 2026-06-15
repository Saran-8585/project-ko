import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import type { CartItem } from '../../types/database';

interface CartItemProps {
  item: CartItem;
  onRemove: (productId: number) => void;
}

export default function CartItemRow({ item, onRemove }: CartItemProps) {
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text variant="bodyMedium" style={{ fontWeight: '500' }}>{item.product_name}</Text>
        <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
          {item.quantity} × {formatCurrency(item.unit_price)}
        </Text>
      </View>
      <Text variant="bodyMedium" style={{ fontWeight: '600', marginRight: 8 }}>
        {formatCurrency(item.subtotal)}
      </Text>
      <IconButton
        icon="close-circle"
        size={20}
        iconColor={colors.error}
        onPress={() => onRemove(item.product_id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
});

import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import type { ProductWithInventory } from '../../types/database';

interface ProductListItemProps {
  product: ProductWithInventory;
  quantity: number;
  threshold: number;
  location: 'shop' | 'storage';
  onPress: (product: ProductWithInventory) => void;
  onTransfer?: (product: ProductWithInventory) => void;
}

export default function ProductListItem({ product, quantity, threshold, location, onPress, onTransfer }: ProductListItemProps) {
  const isLowStock = quantity < threshold;
  const stockColor = isLowStock ? colors.lowStock : quantity < threshold * 2 ? colors.mediumStock : colors.highStock;

  return (
    <TouchableOpacity onPress={() => onPress(product)} style={styles.container}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text variant="bodyMedium" style={{ fontWeight: '500' }}>{product.name}</Text>
          <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
            {product.category} · {formatCurrency(product.selling_price)}/{product.unit}
          </Text>
        </View>
        <View style={styles.right}>
          <View style={[styles.qtyBadge, { backgroundColor: stockColor + '20' }]}>
            <Text style={[styles.qtyText, { color: stockColor }]}>{quantity}</Text>
          </View>
          {onTransfer && (
            <IconButton
              icon="swap-horizontal"
              size={18}
              iconColor={colors.primary}
              onPress={() => onTransfer(product)}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.surface, paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  info: { flex: 1 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  qtyBadge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, minWidth: 40, alignItems: 'center' },
  qtyText: { fontWeight: 'bold', fontSize: 14 },
});

import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Chip, Text } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';

interface QuickProductsProps {
  products: { product_id: number; name: string; selling_price: number; unit: string }[];
  onSelect: (product: any) => void;
}

export default function QuickProducts({ products, onSelect }: QuickProductsProps) {
  if (products.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text variant="labelMedium" style={styles.label}>Quick Select</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.row}>
          {products.map((product) => (
            <Chip
              key={product.product_id}
              onPress={() => onSelect(product)}
              style={styles.chip}
              textStyle={styles.chipText}
              mode="outlined"
              compact
            >
              {product.name} · {formatCurrency(product.selling_price)}
            </Chip>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { color: colors.textSecondary, marginBottom: 6, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 6, paddingRight: 16 },
  chip: { borderRadius: 16, backgroundColor: colors.primary + '10', borderColor: colors.primary + '30' },
  chipText: { fontSize: 12 },
});

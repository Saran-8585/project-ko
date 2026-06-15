import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Divider } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import type { SaleWithItems } from '../../types/database';

interface SaleHistoryItemProps {
  sale: SaleWithItems;
}

export default function SaleHistoryItem({ sale }: SaleHistoryItemProps) {
  return (
    <View>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text variant="bodyMedium" style={{ fontWeight: '600' }}>
            {formatCurrency(sale.total_amount)}
          </Text>
          <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
            {sale.items.length} items · {sale.payment_method.toUpperCase()}
          </Text>
        </View>
        <MaterialCommunityIcons
          name={sale.payment_method === 'cash' ? 'currency-inr' : sale.payment_method === 'upi' ? 'cellphone' : 'bookmark'}
          size={18}
          color={sale.payment_method === 'cash' ? colors.cash : sale.payment_method === 'upi' ? colors.upi : colors.credit}
        />
      </View>
      <Divider />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10 },
});

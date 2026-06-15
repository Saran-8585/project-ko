import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Divider } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDisplayTime } from '../../utils/formatDate';
import type { SaleWithItems } from '../../types/database';

interface RecentSalesProps {
  sales: SaleWithItems[];
}

export default function RecentSales({ sales }: RecentSalesProps) {
  if (sales.length === 0) return null;

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleSmall" style={styles.title}>Recent Sales</Text>
        {sales.map((sale, index) => (
          <View key={sale.id}>
            <View style={styles.row}>
              <View style={styles.left}>
                <MaterialCommunityIcons
                  name={sale.payment_method === 'cash' ? 'currency-inr' : sale.payment_method === 'upi' ? 'cellphone' : 'bookmark'}
                  size={16}
                  color={sale.payment_method === 'cash' ? colors.cash : sale.payment_method === 'upi' ? colors.upi : colors.credit}
                />
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>
                  {formatCurrency(sale.total_amount)}
                </Text>
              </View>
              <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
                {formatDisplayTime(sale.created_at)}
              </Text>
            </View>
            {index < sales.length - 1 && <Divider style={{ marginVertical: 4 }} />}
          </View>
        ))}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginTop: 8, backgroundColor: colors.surface, borderRadius: 8, elevation: 0, borderWidth: 1, borderColor: colors.border },
  title: { fontWeight: '600', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  left: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});

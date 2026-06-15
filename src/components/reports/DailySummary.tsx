import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, Divider } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatFullDate } from '../../utils/formatDate';
import LoadingSpinner from '../common/LoadingSpinner';

interface DailySummaryProps {
  date: Date;
  summary: any;
  topProducts: any[];
  loading: boolean;
  onPrevDay: () => void;
  onNextDay: () => void;
}

export default function DailySummary({ date, summary, topProducts, loading, onPrevDay, onNextDay }: DailySummaryProps) {
  return (
    <View>
      <View style={styles.dateNav}>
        <Button icon="chevron-left" onPress={onPrevDay} compact>Prev</Button>
        <Text variant="titleSmall" style={{ fontWeight: '600' }}>{formatFullDate(date)}</Text>
        <Button icon="chevron-right" onPress={onNextDay} compact>Next</Button>
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : summary ? (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleLarge" style={{ fontWeight: 'bold', color: colors.success, textAlign: 'center' }}>
                {formatCurrency(summary.total_sales)}
              </Text>
              <Text variant="labelMedium" style={{ textAlign: 'center', color: colors.textSecondary }}>Total Sales</Text>

              <Divider style={{ marginVertical: 12 }} />

              <View style={styles.row}>
                <Text style={{ flex: 1 }}>Transactions</Text>
                <Text style={{ fontWeight: '600' }}>{summary.transaction_count}</Text>
              </View>
              <View style={styles.row}>
                <Text style={{ flex: 1 }}>Average</Text>
                <Text style={{ fontWeight: '600' }}>{formatCurrency(summary.average_transaction)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={{ flex: 1, color: colors.cash }}>Cash</Text>
                <Text style={{ fontWeight: '600' }}>{formatCurrency(summary.cash_total)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={{ flex: 1, color: colors.upi }}>UPI</Text>
                <Text style={{ fontWeight: '600' }}>{formatCurrency(summary.upi_total)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={{ flex: 1, color: colors.credit }}>Credit</Text>
                <Text style={{ fontWeight: '600' }}>{formatCurrency(summary.credit_total)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={{ flex: 1, color: colors.error }}>Expenses</Text>
                <Text style={{ fontWeight: '600' }}>{formatCurrency(summary.expense_total)}</Text>
              </View>
            </Card.Content>
          </Card>

          {topProducts.length > 0 && (
            <Card style={[styles.card, { marginTop: 12 }]}>
              <Card.Content>
                <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 8 }}>Top Products</Text>
                {topProducts.map((p: any, i: number) => (
                  <View key={i} style={styles.row}>
                    <Text style={{ flex: 1 }}>{p.product_name}</Text>
                    <Text style={{ fontWeight: '600' }}>{formatCurrency(p.total)}</Text>
                  </View>
                ))}
              </Card.Content>
            </Card>
          )}
        </>
      ) : (
        <Text style={{ textAlign: 'center', color: colors.textSecondary, marginTop: 24 }}>No data for this date</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dateNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 8, elevation: 0, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
});

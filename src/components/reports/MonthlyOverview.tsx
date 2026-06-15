import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Button, Divider } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import LoadingSpinner from '../common/LoadingSpinner';

interface MonthlyOverviewProps {
  year: number;
  month: number;
  data: any;
  loading: boolean;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function MonthlyOverview({ year, month, data, loading, onPrevMonth, onNextMonth }: MonthlyOverviewProps) {
  if (loading) return <LoadingSpinner />;

  return (
    <View>
      <View style={styles.dateNav}>
        <Button icon="chevron-left" onPress={onPrevMonth} compact>Prev</Button>
        <Text variant="titleSmall" style={{ fontWeight: '600' }}>{MONTHS[month - 1]} {year}</Text>
        <Button icon="chevron-right" onPress={onNextMonth} compact>Next</Button>
      </View>

      {data ? (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Text variant="titleMedium" style={{ fontWeight: '600' }}>Summary</Text>
              <View style={styles.row}>
                <Text style={{ flex: 1 }}>Revenue</Text>
                <Text style={{ fontWeight: '600', color: colors.success }}>{formatCurrency(data.total_revenue)}</Text>
              </View>
              <View style={styles.row}>
                <Text style={{ flex: 1 }}>Expenses</Text>
                <Text style={{ fontWeight: '600', color: colors.error }}>{formatCurrency(data.total_expenses)}</Text>
              </View>
              <Divider style={{ marginVertical: 6 }} />
              <View style={styles.row}>
                <Text style={{ flex: 1, fontWeight: '600' }}>Gross Profit</Text>
                <Text style={{ fontWeight: 'bold', color: data.gross_profit >= 0 ? colors.success : colors.error }}>
                  {formatCurrency(data.gross_profit)}
                </Text>
              </View>
            </Card.Content>
          </Card>

          {data.category_breakdown?.length > 0 && (
            <Card style={[styles.card, { marginTop: 12 }]}>
              <Card.Content>
                <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 8 }}>Category Breakdown</Text>
                {data.category_breakdown.map((cat: any, i: number) => (
                  <View key={i} style={styles.row}>
                    <Text style={{ flex: 1 }}>{cat.category}</Text>
                    <Text style={{ fontWeight: '600' }}>{formatCurrency(cat.total)}</Text>
                  </View>
                ))}
              </Card.Content>
            </Card>
          )}

          {data.top_products?.length > 0 && (
            <Card style={[styles.card, { marginTop: 12 }]}>
              <Card.Content>
                <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 8 }}>Top Products</Text>
                {data.top_products.map((p: any, i: number) => (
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
        <Text style={{ textAlign: 'center', color: colors.textSecondary, marginTop: 24 }}>No data for this month</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dateNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 8, elevation: 0, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
});

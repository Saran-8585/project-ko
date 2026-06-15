import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import { CATEGORIES } from '../../constants/categories';
import LoadingSpinner from '../common/LoadingSpinner';

interface ProductPerformanceProps {
  data: any[];
  loading: boolean;
  category: string;
  onCategoryChange: (cat: string) => void;
  onDateRangeChange: () => void;
}

export default function ProductPerformance({ data, loading, category, onCategoryChange }: ProductPerformanceProps) {
  return (
    <View>
      <View style={styles.filterRow}>
        {CATEGORIES.map((cat) => (
          <Chip
            key={cat}
            selected={category === cat}
            onPress={() => onCategoryChange(cat)}
            style={styles.chip}
            textStyle={{ fontSize: 11 }}
            mode="outlined"
            compact
          >
            {cat}
          </Chip>
        ))}
      </View>

      {loading ? (
        <LoadingSpinner />
      ) : data.length > 0 ? (
        data.map((product: any, i: number) => (
          <Card key={i} style={styles.card}>
            <Card.Content>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyMedium" style={{ fontWeight: '500' }}>{product.product_name}</Text>
                  <Text variant="labelSmall" style={{ color: colors.textSecondary }}>{product.category}</Text>
                </View>
                <Text variant="bodyMedium" style={{ fontWeight: '600' }}>{formatCurrency(product.revenue)}</Text>
              </View>
              <View style={styles.statsRow}>
                <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
                  {product.units_sold} units sold
                </Text>
                <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
                  {formatCurrency(product.avg_daily_sales)}/day avg
                </Text>
              </View>
            </Card.Content>
          </Card>
        ))
      ) : (
        <Text style={{ textAlign: 'center', color: colors.textSecondary, marginTop: 24 }}>No data for selected period</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginBottom: 12 },
  chip: { borderRadius: 16, backgroundColor: colors.surface, borderColor: colors.border },
  card: { backgroundColor: colors.surface, borderRadius: 8, marginBottom: 8, elevation: 0, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
});

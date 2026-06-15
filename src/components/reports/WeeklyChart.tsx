import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import LoadingSpinner from '../common/LoadingSpinner';

interface WeeklyChartProps {
  trend: any[];
  weekTotal: number;
  lastWeekTotal: number;
  changePercent: number;
  loading: boolean;
}

export default function WeeklyChart({ trend, weekTotal, lastWeekTotal, changePercent, loading }: WeeklyChartProps) {
  if (loading) return <LoadingSpinner />;

  return (
    <View>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={{ fontWeight: '600' }}>This Week</Text>
          <Text variant="headlineMedium" style={{ fontWeight: 'bold', color: colors.primary, marginVertical: 8 }}>
            {formatCurrency(weekTotal)}
          </Text>
          <View style={styles.row}>
            <Text style={{ flex: 1, color: colors.textSecondary }}>vs Last Week</Text>
            <Text style={{ fontWeight: '600', color: changePercent >= 0 ? colors.success : colors.error }}>
              {changePercent >= 0 ? '+' : ''}{changePercent}%
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={{ flex: 1, color: colors.textSecondary }}>Last Week</Text>
            <Text style={{ fontWeight: '600' }}>{formatCurrency(lastWeekTotal)}</Text>
          </View>
        </Card.Content>
      </Card>

      {trend.length > 0 && (
        <Card style={[styles.card, { marginTop: 12 }]}>
          <Card.Content>
            <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 8 }}>Daily Breakdown</Text>
            {trend.map((day: any, i: number) => (
              <View key={i} style={styles.row}>
                <Text style={{ flex: 1 }}>{day.day_date}</Text>
                <View style={styles.barContainer}>
                  <View style={[styles.bar, { width: `${Math.min(100, (day.total / Math.max(...trend.map((t: any) => t.total), 1)) * 100)}%` }]} />
                </View>
                <Text style={{ fontWeight: '600', minWidth: 70, textAlign: 'right' }}>{formatCurrency(day.total)}</Text>
              </View>
            ))}
          </Card.Content>
        </Card>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 8, elevation: 0, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  barContainer: { flex: 1, height: 8, backgroundColor: colors.background, borderRadius: 4, marginHorizontal: 8, overflow: 'hidden' },
  bar: { height: '100%', backgroundColor: colors.primary, borderRadius: 4 },
});

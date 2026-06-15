import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../constants/colors';

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  iconColor: string;
  badge?: number;
}

export default function SummaryCard({ title, value, subtitle, icon, iconColor, badge }: SummaryCardProps) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.row}>
          <MaterialCommunityIcons name={icon} size={28} color={iconColor} />
          {badge != null && badge > 0 && (
            <View style={[styles.badge, { backgroundColor: colors.error }]}>
              <Text style={styles.badgeText}>{badge > 99 ? '99+' : badge}</Text>
            </View>
          )}
        </View>
        <Text variant="titleLarge" style={styles.value}>{value}</Text>
        <Text variant="labelSmall" style={styles.title}>{title}</Text>
        {subtitle && <Text variant="labelSmall" style={styles.subtitle}>{subtitle}</Text>}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.surface, borderRadius: 8, elevation: 0, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  badge: { borderRadius: 10, minWidth: 20, height: 20, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  value: { fontWeight: 'bold', marginBottom: 2 },
  title: { color: colors.textSecondary },
  subtitle: { color: colors.textSecondary, marginTop: 2 },
});

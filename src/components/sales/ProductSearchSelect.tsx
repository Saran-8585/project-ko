import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Searchbar, Divider } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { searchProductsForSale } from '../../db/products';
import { formatCurrency } from '../../utils/formatCurrency';

interface ProductSearchSelectProps {
  onSelect: (product: any) => void;
}

export default function ProductSearchSelect({ onSelect }: ProductSearchSelectProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = useCallback(async (text: string) => {
    setQuery(text);
    if (text.trim().length < 1) {
      setResults([]);
      setShowResults(false);
      return;
    }
    try {
      const data = await searchProductsForSale(text);
      setResults(data);
      setShowResults(true);
    } catch {}
  }, []);

  const handleSelect = (product: any) => {
    onSelect(product);
    setQuery('');
    setResults([]);
    setShowResults(false);
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search products..."
        value={query}
        onChangeText={handleSearch}
        style={styles.searchbar}
        elevation={0}
      />
      {showResults && results.length > 0 && (
        <View style={styles.dropdown}>
          <FlatList
            data={results}
            keyExtractor={(item) => String(item.product_id)}
            style={{ maxHeight: 200 }}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handleSelect(item)} style={styles.resultItem}>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyMedium" style={{ fontWeight: '500' }}>{item.name}</Text>
                  <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
                    {formatCurrency(item.selling_price)} · {item.available_qty} in stock
                  </Text>
                </View>
                <Text variant="labelSmall" style={{ color: colors.primary }}>ADD</Text>
              </TouchableOpacity>
            )}
            ItemSeparatorComponent={() => <Divider />}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { zIndex: 10 },
  searchbar: { backgroundColor: colors.surface, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
  dropdown: { backgroundColor: colors.surface, borderRadius: 8, borderWidth: 1, borderColor: colors.border, marginTop: 4, elevation: 4 },
  resultItem: { flexDirection: 'row', alignItems: 'center', padding: 12 },
});

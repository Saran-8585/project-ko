import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Modal, Portal, Text, TextInput, Button, SegmentedButtons, Divider } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { CATEGORIES } from '../../constants/categories';
import { UNITS } from '../../constants/units';

interface AddProductModalProps {
  visible: boolean;
  onDismiss: () => void;
  onSave: (name: string, category: string, unit: string, sellingPrice: number, costPrice: number | null, shopQty: number, storageQty: number, threshold: number) => Promise<void>;
}

export default function AddProductModal({ visible, onDismiss, onSave }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[1]!);
  const [unit, setUnit] = useState<string>(UNITS[0]!);
  const [sellingPrice, setSellingPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [shopQty, setShopQty] = useState('0');
  const [storageQty, setStorageQty] = useState('0');
  const [threshold, setThreshold] = useState('5');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!name.trim() || !sellingPrice) return;
    setSaving(true);
    try {
      await onSave(
        name.trim(),
        category,
        unit,
        parseFloat(sellingPrice),
        costPrice ? parseFloat(costPrice) : null,
        parseInt(shopQty) || 0,
        parseInt(storageQty) || 0,
        parseInt(threshold) || 5
      );
      setName('');
      setSellingPrice('');
      setCostPrice('');
      setShopQty('0');
      setStorageQty('0');
      onDismiss();
    } catch (err) {
      console.error(err);
    }
    setSaving(false);
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <ScrollView>
          <Text variant="titleLarge" style={styles.title}>Add Product</Text>
          <Divider style={{ marginVertical: 12 }} />

          <TextInput label="Product Name" value={name} onChangeText={setName} mode="outlined" style={styles.input} />

          <Text variant="labelMedium" style={{ marginBottom: 6, color: colors.textSecondary }}>Category</Text>
          <SegmentedButtons
            value={category}
            onValueChange={setCategory as any}
            buttons={CATEGORIES.filter(c => c !== 'All').map(c => ({ value: c, label: c }))}
            style={{ marginBottom: 12 }}
          />

          <Text variant="labelMedium" style={{ marginBottom: 6, color: colors.textSecondary }}>Unit</Text>
          <SegmentedButtons
            value={unit}
            onValueChange={setUnit as any}
            buttons={UNITS.map(u => ({ value: u, label: u }))}
            style={{ marginBottom: 12 }}
          />

          <TextInput label="Selling Price (₹)" value={sellingPrice} onChangeText={setSellingPrice} mode="outlined" keyboardType="numeric" style={styles.input} />
          <TextInput label="Cost Price (₹) (optional)" value={costPrice} onChangeText={setCostPrice} mode="outlined" keyboardType="numeric" style={styles.input} />

          <Divider style={{ marginVertical: 8 }} />
          <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 8 }}>Initial Stock</Text>

          <TextInput label="Shop Quantity" value={shopQty} onChangeText={setShopQty} mode="outlined" keyboardType="numeric" style={styles.input} />
          <TextInput label="Storage Quantity" value={storageQty} onChangeText={setStorageQty} mode="outlined" keyboardType="numeric" style={styles.input} />
          <TextInput label="Low Stock Threshold" value={threshold} onChangeText={setThreshold} mode="outlined" keyboardType="numeric" style={styles.input} />

          <Button mode="contained" onPress={handleSave} loading={saving} style={styles.saveButton}>
            Add Product
          </Button>
        </ScrollView>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: { backgroundColor: colors.surface, padding: 24, margin: 16, borderRadius: 12, maxHeight: '90%' },
  title: { fontWeight: 'bold' },
  input: { backgroundColor: colors.surface, marginBottom: 8 },
  saveButton: { marginTop: 16, backgroundColor: colors.primary },
});

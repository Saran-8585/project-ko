import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Modal, Portal, Text, TextInput, Button, Divider, Chip } from 'react-native-paper';
import { colors } from '../../constants/colors';
import { formatCurrency } from '../../utils/formatCurrency';
import { updateProduct } from '../../db/products';
import { adjustStock } from '../../db/inventory';
import type { ProductWithInventory } from '../../types/database';

interface ProductDetailModalProps {
  visible: boolean;
  product: ProductWithInventory;
  onDismiss: () => void;
  onSaved: () => void;
}

export default function ProductDetailModal({ visible, product, onDismiss, onSaved }: ProductDetailModalProps) {
  const [name, setName] = useState(product.name);
  const [category, setCategory] = useState(product.category);
  const [unit, setUnit] = useState(product.unit);
  const [sellingPrice, setSellingPrice] = useState(String(product.selling_price));
  const [costPrice, setCostPrice] = useState(String(product.cost_price ?? ''));
  const [shopAdjust, setShopAdjust] = useState(String(product.shop_qty));
  const [storageAdjust, setStorageAdjust] = useState(String(product.storage_qty));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProduct(product.id, name, category, unit, parseFloat(sellingPrice), costPrice ? parseFloat(costPrice) : null);

      const newShop = parseFloat(shopAdjust);
      if (newShop !== product.shop_qty) {
        await adjustStock(product.id, 'shop', newShop, 'Manual adjustment');
      }
      const newStorage = parseFloat(storageAdjust);
      if (newStorage !== product.storage_qty) {
        await adjustStock(product.id, 'storage', newStorage, 'Manual adjustment');
      }

      onSaved();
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
          <Text variant="titleLarge" style={styles.title}>{product.name}</Text>
          <Divider style={{ marginVertical: 12 }} />

          <TextInput label="Name" value={name} onChangeText={setName} mode="outlined" style={styles.input} />
          <TextInput label="Category" value={category} onChangeText={setCategory} mode="outlined" style={styles.input} />
          <TextInput label="Unit" value={unit} onChangeText={setUnit} mode="outlined" style={styles.input} />
          <TextInput label="Selling Price" value={sellingPrice} onChangeText={setSellingPrice} mode="outlined" keyboardType="numeric" style={styles.input} />
          <TextInput label="Cost Price" value={costPrice} onChangeText={setCostPrice} mode="outlined" keyboardType="numeric" style={styles.input} />

          <Divider style={{ marginVertical: 12 }} />
          <Text variant="titleSmall" style={{ fontWeight: '600', marginBottom: 8 }}>Stock Adjustment</Text>
          <TextInput label="Shop Quantity" value={shopAdjust} onChangeText={setShopAdjust} mode="outlined" keyboardType="numeric" style={styles.input} />
          <TextInput label="Storage Quantity" value={storageAdjust} onChangeText={setStorageAdjust} mode="outlined" keyboardType="numeric" style={styles.input} />

          <View style={styles.row}>
            <Text variant="labelSmall" style={{ color: colors.textSecondary }}>
              Current: Shop {product.shop_qty} · Storage {product.storage_qty}
            </Text>
          </View>

          <Button mode="contained" onPress={handleSave} loading={saving} style={styles.saveButton}>
            Save Changes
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
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 4 },
  saveButton: { marginTop: 16, backgroundColor: colors.primary },
});

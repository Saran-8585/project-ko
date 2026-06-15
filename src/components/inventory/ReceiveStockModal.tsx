import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Modal, Portal, Text, Button, TextInput, SegmentedButtons } from 'react-native-paper';
import { colors } from '../../constants/colors';

interface ReceiveStockModalProps {
  visible: boolean;
  onDismiss: () => void;
  onReceive: (productId: number, quantity: number, destination: 'storage' | 'shop', notes: string | null) => Promise<void>;
}

export default function ReceiveStockModal({ visible, onDismiss, onReceive }: ReceiveStockModalProps) {
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [destination, setDestination] = useState<'storage' | 'shop'>('storage');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReceive = async () => {
    const pid = parseInt(productId);
    const qty = parseFloat(quantity);
    if (isNaN(pid) || isNaN(qty) || qty <= 0) return;
    setLoading(true);
    try {
      await onReceive(pid, qty, destination, notes || null);
      setProductId('');
      setQuantity('');
      onDismiss();
    } catch (err: any) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <Text variant="titleLarge" style={styles.title}>Receive Stock</Text>
        <TextInput
          label="Product ID"
          value={productId}
          onChangeText={setProductId}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
        <TextInput
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
        <SegmentedButtons
          value={destination}
          onValueChange={(v) => setDestination(v as 'storage' | 'shop')}
          buttons={[
            { value: 'storage', label: 'Storage' },
            { value: 'shop', label: 'Shop' },
          ]}
          style={{ marginBottom: 12 }}
        />
        <TextInput
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          style={styles.input}
        />
        <Button mode="contained" onPress={handleReceive} loading={loading} style={styles.button}>
          Receive
        </Button>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: { backgroundColor: colors.surface, padding: 24, margin: 16, borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 16 },
  input: { backgroundColor: colors.surface, marginBottom: 12 },
  button: { backgroundColor: colors.success, marginTop: 8 },
});

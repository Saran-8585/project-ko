import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Modal, Portal, Text, Button, TextInput } from 'react-native-paper';
import { colors } from '../../constants/colors';

interface TransferBottomSheetProps {
  visible: boolean;
  onDismiss: () => void;
  onTransfer: (productId: number, quantity: number, notes: string | null) => Promise<void>;
}

export default function TransferBottomSheet({ visible, onDismiss, onTransfer }: TransferBottomSheetProps) {
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTransfer = async () => {
    const qty = parseFloat(quantity);
    if (isNaN(qty) || qty <= 0) return;
    setLoading(true);
    try {
      await onTransfer(0, qty, notes || null);
      onDismiss();
    } catch (err: any) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modal}>
        <Text variant="titleLarge" style={styles.title}>Transfer to Shop</Text>
        <TextInput
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />
        <TextInput
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          style={styles.input}
        />
        <Button mode="contained" onPress={handleTransfer} loading={loading} style={styles.button}>
          Transfer
        </Button>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: { backgroundColor: colors.surface, padding: 24, margin: 16, borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 16 },
  input: { backgroundColor: colors.surface, marginBottom: 12 },
  button: { backgroundColor: colors.primary, marginTop: 8 },
});

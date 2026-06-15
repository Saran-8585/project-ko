import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, BackHandler, Alert } from 'react-native';
import { PaperProvider, Portal, Dialog, Button, Text } from 'react-native-paper';
import { StatusBar, ActivityIndicator } from 'react-native';
import { theme } from './src/constants/theme';
import { useDatabase } from './src/hooks/useDatabase';
import { colors } from './src/constants/colors';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const { isReady, error } = useDatabase();
  const [splashDone, setSplashDone] = useState(false);
  const [exitVisible, setExitVisible] = useState(false);
  const currentRouteRef = useRef('Home');

  useEffect(() => {
    if (isReady || error) {
      setTimeout(() => setSplashDone(true), 300);
    }
  }, [isReady, error]);

  useEffect(() => {
    const onBackPress = () => {
      if (currentRouteRef.current === 'Home') {
        setExitVisible(true);
        return true;
      }
      return false;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, []);

  if (!splashDone) {
    return (
      <View style={styles.splash}>
        <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <AppNavigator />
      <Portal>
        <Dialog visible={exitVisible} onDismiss={() => setExitVisible(false)}>
          <Dialog.Title>Exit App?</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">Are you sure you want to exit?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setExitVisible(false)}>Cancel</Button>
            <Button onPress={() => BackHandler.exitApp()} textColor={colors.error}>Exit</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
});

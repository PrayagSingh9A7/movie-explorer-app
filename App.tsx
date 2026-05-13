import React from 'react';
import {ActivityIndicator, StatusBar, StyleSheet, View} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {colors} from './src/constants/colors';
import {useAppLifecycle} from './src/hooks/useAppLifecycle';
import {AppNavigator} from './src/navigation/AppNavigator';
import {store} from './src/redux/store';

const AppBootstrap = () => {
  const isReady = useAppLifecycle();

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return <AppNavigator />;
};

const App = () => (
  <Provider store={store}>
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppBootstrap />
    </SafeAreaProvider>
  </Provider>
);

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
  },
});

export default App;

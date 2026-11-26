import { StatusBar, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <Text accessibilityRole="header" style={styles.title}>
        Eclipsium
      </Text>
      <Text style={styles.subtitle}>Offline-first fitness tracker</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#151321',
  },
  title: {
    color: '#f8f6ff',
    fontSize: 36,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    color: '#c5bed9',
    fontSize: 16,
    textAlign: 'center',
  },
});

import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>MultiRole</Text>
      <Text style={styles.sub}>Expo project setup — more screens coming next.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F6F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1D26',
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    color: '#5C6370',
    textAlign: 'center',
  },
});

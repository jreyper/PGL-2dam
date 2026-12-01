import { View, Button } from 'react-native';
import { router } from 'expo-router';

export default function Pantalla1() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {/* TypeScript ignora la comprobación de tipos en ese dato concreto */}
      <Button title="Ir a Pantalla 2" onPress={() => router.push('/stack/p22/pantalla2' as any)}/>
    </View>
  );
}

// Pantalla de inicio: muestra los accesos para entrar en las distintas prácticas.
import { View, Button } from 'react-native';
import { router } from 'expo-router';

// Componente o función Pantalla1: es el punto principal de esta parte del código.
export default function Pantalla1() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {/* TypeScript ignora la comprobación de tipos en ese dato concreto */}
      <Button title="Ir a Pantalla 2" onPress={() => router.push('/stack/p22/pantalla2' as any)}/>
    </View>
  );
}

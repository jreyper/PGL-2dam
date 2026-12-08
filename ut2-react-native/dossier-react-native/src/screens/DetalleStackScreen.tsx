// Pantalla de la práctica: DetalleStackScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { router } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

// Componente o función DetalleStackScreen: es el punto principal de esta parte del código.
export default function DetalleStackScreen() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Estás en la pantalla de Detalle</Text>
      <Button title="Volver atrás" onPress={() => router.back()} />
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, backgroundColor: '#fff' },
  texto: { fontSize: 18 },
});

// Pantalla de la práctica: SegundaPantallaScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { router } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

// Componente o función SegundaPantallaScreen: es el punto principal de esta parte del código.
export default function SegundaPantallaScreen() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Segunda Pantalla</Text>
      <Button
        title="Ir a Tercera (como invitado)"
        onPress={() => router.push('/stack/p21/tercera')}
      />
      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 14, backgroundColor: '#fff' },
  titulo: { fontSize: 20, fontWeight: 'bold' },
});

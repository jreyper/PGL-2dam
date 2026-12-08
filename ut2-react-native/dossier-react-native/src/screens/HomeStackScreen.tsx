// Pantalla de la práctica: HomeStackScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

// Componente o función HomeStackScreen: es el punto principal de esta parte del código.
export default function HomeStackScreen() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Pantalla Principal (HomeScreen)</Text>
      <Link href="/stack/p20/detalle" style={styles.boton}>
        Ir a detalle
      </Link>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, backgroundColor: '#fff' },
  texto: { fontSize: 20, fontWeight: 'bold' },
  boton: { backgroundColor: '#0066cc', color: '#fff', padding: 12, borderRadius: 8 },
});

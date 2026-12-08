// Pantalla de la práctica: TerceraPantallaScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { router, useLocalSearchParams } from 'expo-router';
import { Button, StyleSheet, Text, View } from 'react-native';

// Componente o función TerceraPantallaScreen: es el punto principal de esta parte del código.
export default function TerceraPantallaScreen() {
  const { userName } = useLocalSearchParams<{ userName?: string }>();

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Hola, {userName || 'invitado'}</Text>
      <Button title="Volver" onPress={() => router.back()} />
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 14, backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold' },
});

// Pantalla de la práctica: HolaMundoScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { StyleSheet, Text, View } from 'react-native';

// Componente o función Index: es el punto principal de esta parte del código.
export default function Index() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.pantalla}>
      <Text>¡Hola mundo! Soy Javi</Text>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  pantalla: {
    alignItems: 'center',
    backgroundColor: 'lightpink',
    flex: 1,
    justifyContent: 'center',
  },
});
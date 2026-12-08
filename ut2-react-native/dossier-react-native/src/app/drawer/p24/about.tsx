// Pantalla o navegación de la sección about: organiza el contenido que se muestra al usuario.
import { Text, View } from 'react-native';

// Componente o función AboutScreen: es el punto principal de esta parte del código.
export default function AboutScreen() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 }}>
      <Text>Nombre: Javier</Text>
      <Text>Curso: 2º DAM</Text>
      <Text>Módulo: PGL</Text>
    </View>
  );
}

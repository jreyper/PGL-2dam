// Pantalla o navegación de la sección about: organiza el contenido que se muestra al usuario.
import { View, Text } from 'react-native';
// Componente o función About: es el punto principal de esta parte del código.
export default function About() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 }}><Text>Javier Reyes</Text><Text>2º DAM · PGL</Text></View>;
}

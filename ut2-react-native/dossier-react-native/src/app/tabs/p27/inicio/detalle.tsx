// Pantalla o navegación de la sección detalle: organiza el contenido que se muestra al usuario.
import { Link } from 'expo-router';
import { View, Text } from 'react-native';
// Componente o función Detalle: es el punto principal de esta parte del código.
export default function Detalle() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}><Text>Pantalla de detalle dentro del Stack</Text><Link href="/tabs/p27/inicio">Volver al inicio</Link></View>;
}

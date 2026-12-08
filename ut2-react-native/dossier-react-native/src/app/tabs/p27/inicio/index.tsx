// Pantalla de inicio: muestra los accesos para entrar en las distintas prácticas.
import { Link } from 'expo-router';
import { View, Text } from 'react-native';
// Componente o función Inicio: es el punto principal de esta parte del código.
export default function Inicio() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 }}><Text>Sección de inicio</Text><Link href="/tabs/p27/inicio/detalle">Abrir detalle</Link></View>;
}

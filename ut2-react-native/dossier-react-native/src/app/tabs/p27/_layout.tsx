// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Tabs } from 'expo-router';
// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <Tabs><Tabs.Screen name="index" options={{ href: null }} /><Tabs.Screen name="inicio" options={{ title: 'Inicio' }} /><Tabs.Screen name="perfil" options={{ title: 'Perfil' }} /></Tabs>;
}

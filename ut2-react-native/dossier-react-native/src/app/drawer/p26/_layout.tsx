// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Drawer } from 'expo-router/drawer';
// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <Drawer screenOptions={{ drawerStyle: { width: 220 } }}>
    <Drawer.Screen name="index" options={{ title: 'Mascotas' }} />
    <Drawer.Screen name="[id]" options={{ drawerItemStyle: { display: 'none' }, title: 'Detalle' }} />
  </Drawer>;
}

// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Text } from 'react-native';

// Función auxiliar ContenidoDrawer: prepara una acción o contenido que se utiliza en esta parte.
function ContenidoDrawer(props: any) {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <DrawerContentScrollView {...props}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', padding: 16 }}>Mi menú</Text>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}

// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Drawer
      drawerContent={props => <ContenidoDrawer {...props} />}
      screenOptions={{
        drawerStyle: { width: 200, backgroundColor: '#e8f5e9' },
        drawerActiveTintColor: '#087f5b',
        headerStyle: { backgroundColor: '#087f5b' },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen name="index" options={{ title: 'Inicio' }} />
      <Drawer.Screen name="about" options={{ title: 'About' }} />
    </Drawer>
  );
}

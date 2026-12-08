// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Drawer } from 'expo-router/drawer';
import { TareasProvider } from '../../../context/TareasContext';

// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <TareasProvider>
      <Drawer>
        <Drawer.Screen name="tareas" options={{ title: 'Tareas', headerShown: false }} />
        <Drawer.Screen name="about" options={{ title: 'About' }} />
      </Drawer>
    </TareasProvider>
  );
}

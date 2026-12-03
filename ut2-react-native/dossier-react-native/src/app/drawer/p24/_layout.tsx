import { Drawer } from 'expo-router/drawer';
import { TareasProvider } from '../../../context/TareasContext';

export default function Layout() {
  return (
    <TareasProvider>
      <Drawer>
        <Drawer.Screen name="tareas" options={{ title: 'Tareas', headerShown: false }} />
        <Drawer.Screen name="about" options={{ title: 'About' }} />
      </Drawer>
    </TareasProvider>
  );
}

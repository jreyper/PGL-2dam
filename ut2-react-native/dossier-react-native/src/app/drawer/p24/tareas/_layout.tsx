// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Stack } from 'expo-router';

// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Lista de Tareas' }} />
      <Stack.Screen name="detalle" options={{ title: 'Tarea' }} />
    </Stack>
  );
}

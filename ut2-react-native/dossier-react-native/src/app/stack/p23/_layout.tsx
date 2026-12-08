// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Stack } from 'expo-router';
import { TareasProvider } from './TareasContext';

// Componente o función P23Layout: es el punto principal de esta parte del código.
export default function P23Layout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <TareasProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Lista de Tareas' }} />
        <Stack.Screen name="editar" options={{ title: 'Crear / Editar Tarea' }} />
      </Stack>
    </TareasProvider>
  );
}

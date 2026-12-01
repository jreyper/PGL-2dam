import { Stack } from 'expo-router';
import { TareasProvider } from './TareasContext';

export default function P23Layout() {
  return (
    <TareasProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Lista de Tareas' }} />
        <Stack.Screen name="editar" options={{ title: 'Crear / Editar Tarea' }} />
      </Stack>
    </TareasProvider>
  );
}

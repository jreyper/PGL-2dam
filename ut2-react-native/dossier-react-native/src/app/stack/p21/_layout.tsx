// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Stack } from 'expo-router';

// Componente o función LayoutP21: es el punto principal de esta parte del código.
export default function LayoutP21() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Primera Pantalla' }} />
      <Stack.Screen name="segunda" options={{ title: 'Segunda Pantalla' }} />
      <Stack.Screen name="tercera" options={{ title: 'Tercera Pantalla' }} />
    </Stack>
  );
}

// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Stack } from 'expo-router';

// Componente o función LayoutP20: es el punto principal de esta parte del código.
export default function LayoutP20() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Inicio P20' }} />
      <Stack.Screen name="detalle" options={{ title: 'Detalle P20' }} />
    </Stack>
  );
}

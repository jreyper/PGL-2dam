// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Stack } from 'expo-router';

// Componente o función LayoutP22: es el punto principal de esta parte del código.
export default function LayoutP22() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1e3a8a' }, // Color de fondo
        headerTintColor: '#ffffff', // Texto en blanco
        headerTitleAlign: 'center', // Título centrado
        title: 'Javier', // Cambia esto por tu nombre
        headerBackVisible: false, // Oculta la flecha de volver
      }}
    />
  );
}

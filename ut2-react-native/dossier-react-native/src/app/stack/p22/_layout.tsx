import { Stack } from 'expo-router';

export default function LayoutP22() {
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

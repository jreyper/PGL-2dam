// Configuración de la navegación: define cómo se organizan las pantallas de esta sección.
import { Stack } from 'expo-router';

// Componente o función RootLayout: es el punto principal de esta parte del código.
export default function RootLayout() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Índice de Prácticas' }} />
      <Stack.Screen name="practica01" options={{ title: 'Práctica 1 · Hola Mundo' }} />
      <Stack.Screen name="practica02" options={{ title: 'Práctica 2 · Contador' }} />
      <Stack.Screen name="practica03" options={{ title: 'Práctica 3 · InicioScreen' }} />
      <Stack.Screen name="practica04" options={{ title: 'Práctica 4 · Tres Cajas' }} />
      <Stack.Screen name="practica05" options={{ title: 'Práctica 5 · Flex Dinámico' }} />
      <Stack.Screen name="practica06" options={{ title: 'Práctica 6 · Touchables' }} />
      <Stack.Screen name="practica07" options={{ title: 'Práctica 7 · Estilos por Props' }} />
      <Stack.Screen name="practica08" options={{ title: 'Práctica 8 · Círculos Dinámicos' }} />
      <Stack.Screen name="practica09" options={{ title: 'Práctica 9 · Alineación e Imágenes' }} />
      <Stack.Screen name="practica09_1" options={{ title: 'Práctica 9.1 · Imagen Aleatoria' }} />
      <Stack.Screen name="practica10" options={{ title: 'Práctica 10 · Calculadora' }} />
      <Stack.Screen name="practica11" options={{ title: 'Práctica 11 · Hook personalizado calculadora' }} />
      <Stack.Screen name="practica12" options={{ title: 'Práctica 12 · Color aleatorio' }} />
      <Stack.Screen name="practica13" options={{ title: 'Práctica 13 · Introducir el color' }} />
      <Stack.Screen name="practica14" options={{ title: 'Práctica 14 · Borde activado por switch' }} />
      <Stack.Screen name="practica15" options={{ title: 'Práctica 15 · Completar formulario' }} />
      <Stack.Screen name="practica16" options={{ title: 'Práctica 16 · Lista de productos' }} />
      <Stack.Screen name="practica17" options={{ title: 'Práctica 17 · Tarjetas para calcular el IMC' }} />
      <Stack.Screen name="practica18" options={{ title: 'Práctica 18 · Diario de emociones' }} />
      <Stack.Screen name="practica19" options={{ title: 'Práctica 19 · Insertar emoticonos' }} />
      <Stack.Screen name="stack/p20" options={{ title: 'Práctica 20 · Primer Stack' }} />
      <Stack.Screen name="stack/p21" options={{ title: 'Práctica 21 · Stack con tres pantallas' }} />
      <Stack.Screen name="stack/p22" options={{ title: 'Práctica 22 · Personalizar cabecera' }} />
      <Stack.Screen name="stack/p23" options={{ title: 'Práctica 23 · Lista de tareas' }} />
      <Stack.Screen name="drawer/p24" options={{ title: 'Práctica 24 · Drawer con tareas y «About»' }} />
      <Stack.Screen name="drawer/p25" options={{ title: 'Práctica 25 · Drawer personalizado' }} />
      <Stack.Screen name="drawer/p26" options={{ title: 'Práctica 26 · Mascotas' }} />
      <Stack.Screen name="tabs/p27" options={{ title: 'Práctica 27 · Tabs y Stack' }} />
      <Stack.Screen name="pokemon/p28" options={{ title: 'Práctica 28 · Pokémon' }} />
      <Stack.Screen name="ubicacion/p29" options={{ title: 'Práctica 29 · Localización' }} />
      <Stack.Screen name="ubicacion/p30" options={{ title: 'Práctica 30 · Historial' }} />
      <Stack.Screen name="web/p31" options={{ title: 'Práctica 31 · Web y noticias' }} />
      <Stack.Screen name="sql/p32" options={{ title: 'Práctica 32 · Guardar personas' }} />
      <Stack.Screen name="sql/p33" options={{ title: 'Práctica 33 · Recuperar personas' }} />
      <Stack.Screen name="sql/tienda" options={{ title: 'Tienda SQLite' }} />
      <Stack.Screen name="sql/casas" options={{ title: 'Propietarios y casas' }} />
    </Stack>
  );
}

// Pantalla de la Pokédex: muestra o consulta la información de los Pokémon.
import { Stack } from 'expo-router';
// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() { return <Stack><Stack.Screen name="index" options={{ title: 'Pokédex' }} /><Stack.Screen name="detalle" options={{ title: 'Pokémon' }} /></Stack>; }

// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { Tabs } from 'expo-router';
// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() { return <Tabs><Tabs.Screen name="index" options={{ title: 'Propietarios' }} /><Tabs.Screen name="casas" options={{ title: 'Casas' }} /><Tabs.Screen name="asociar" options={{ title: 'Asociar' }} /><Tabs.Screen name="lista" options={{ title: 'Relaciones' }} /><Tabs.Screen name="transaccion" options={{ title: 'Transacción' }} /></Tabs>; }

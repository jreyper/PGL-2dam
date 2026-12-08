// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { Tabs } from 'expo-router';
// Componente o función Layout: es el punto principal de esta parte del código.
export default function Layout() { return <Tabs><Tabs.Screen name="index" options={{ title: 'Productos' }} /><Tabs.Screen name="categorias" options={{ title: 'Categorías' }} /><Tabs.Screen name="lista" options={{ title: 'Por categoría' }} /></Tabs>; }

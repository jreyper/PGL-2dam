// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Fila = { id: number; categoria: string; productos: string };
// Componente o función ListaCategorias: es el punto principal de esta parte del código.
export default function ListaCategorias() {
  // Estado de lista: guarda un dato que puede cambiar; setLista permite actualizarlo.
  const [lista, setLista] = useState<Fila[]>([]);
  // Ejecuta esta tarea cuando la pantalla vuelve a estar activa, por ejemplo para recargar datos.
  useFocusEffect(useCallback(() => { (async () => { const db = await abrirDB(); setLista(await db.getAllAsync<Fila>(`SELECT c.id,c.nombre AS categoria, GROUP_CONCAT(p.nombre, ', ') AS productos FROM categorias c LEFT JOIN productos p ON p.categoria_id=c.id GROUP BY c.id ORDER BY c.nombre`)); })(); }, []));
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, padding: 16 }}><FlatList data={lista} keyExtractor={c => String(c.id)} renderItem={({ item }) => <View style={{ padding: 12, marginBottom: 8, backgroundColor: '#eef2ff' }}><Text style={{ fontWeight: 'bold' }}>{item.categoria}</Text><Text>{item.productos || 'Sin productos'}</Text></View>} ListEmptyComponent={<Text>No hay categorías</Text>} /></View>;
}

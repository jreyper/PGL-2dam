// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Categoria = { id: number; nombre: string };
// Componente o función Categorias: es el punto principal de esta parte del código.
export default function Categorias() {
  // Estado de nombre: guarda un dato que puede cambiar; setNombre permite actualizarlo.
  const [nombre, setNombre] = useState(''); const [lista, setLista] = useState<Categoria[]>([]); const [mensaje, setMensaje] = useState('');
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const cargar = async () => { const db = await abrirDB(); setLista(await db.getAllAsync<Categoria>('SELECT id,nombre FROM categorias ORDER BY nombre')); };
  // Ejecuta esta tarea cuando la pantalla vuelve a estar activa, por ejemplo para recargar datos.
  useFocusEffect(useCallback(() => { cargar(); }, []));
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const guardar = async () => { if (!nombre.trim()) return; try { const db = await abrirDB(); await db.runAsync('INSERT INTO categorias (nombre) VALUES (?)', nombre.trim()); setNombre(''); setMensaje('Categoría guardada'); await cargar(); } catch { setMensaje('Esa categoría ya existe'); } };
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, padding: 16, gap: 10 }}><TextInput placeholder="Nombre de categoría" value={nombre} onChangeText={setNombre} style={{ borderWidth: 1, padding: 10 }} /><Button title="Guardar categoría" onPress={guardar} /><Text>{mensaje}</Text><FlatList data={lista} keyExtractor={c => String(c.id)} renderItem={({ item }) => <Text style={{ padding: 8 }}>{item.id}. {item.nombre}</Text>} /></View>;
}

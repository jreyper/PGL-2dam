// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Button, FlatList, Text, View } from 'react-native';
import { abrirDB } from '../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Persona = { id: number; nombre: string };
// Componente o función RecuperarPersonas: es el punto principal de esta parte del código.
export default function RecuperarPersonas() {
  // Estado de personas: guarda un dato que puede cambiar; setPersonas permite actualizarlo.
  const [personas, setPersonas] = useState<Persona[]>([]);
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const cargar = async () => { const db = await abrirDB(); setPersonas(await db.getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id DESC')); };
  // Ejecuta esta tarea cuando la pantalla vuelve a estar activa, por ejemplo para recargar datos.
  useFocusEffect(useCallback(() => { cargar(); }, []));
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, padding: 16 }}><Button title="Actualizar" onPress={cargar} /><FlatList data={personas} keyExtractor={p => String(p.id)} renderItem={({ item }) => <Text style={{ padding: 10 }}>{item.id}. {item.nombre}</Text>} ListEmptyComponent={<Text>No hay personas guardadas</Text>} /></View>;
}

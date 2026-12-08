// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useEffect, useState } from 'react';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { abrirDB } from '../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Persona = { id: number; nombre: string };
// Componente o función GuardarPersonas: es el punto principal de esta parte del código.
export default function GuardarPersonas() {
  // Estado de nombre: guarda un dato que puede cambiar; setNombre permite actualizarlo.
  const [nombre, setNombre] = useState(''); const [personas, setPersonas] = useState<Persona[]>([]); const [mensaje, setMensaje] = useState('');
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const cargar = async () => { const db = await abrirDB(); setPersonas(await db.getAllAsync<Persona>('SELECT id, nombre FROM personas ORDER BY id DESC')); };
  // Este efecto ejecuta una tarea al mostrarse el componente o cuando cambian sus dependencias.
  useEffect(() => { cargar(); }, []);
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const guardar = async () => { if (!nombre.trim()) { setMensaje('Escribe un nombre'); return; } const db = await abrirDB(); await db.runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre.trim()); setNombre(''); setMensaje('Persona guardada'); await cargar(); };
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, padding: 16, gap: 10 }}><TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={{ borderWidth: 1, padding: 10 }} /><Button title="Guardar persona" onPress={guardar} /><Text>{mensaje}</Text><FlatList data={personas} keyExtractor={p => String(p.id)} renderItem={({ item }) => <Text style={{ padding: 8 }}>{item.id}. {item.nombre}</Text>} /></View>;
}

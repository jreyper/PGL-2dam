// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Propietario = { id: number; nombre: string };
// Componente o función Propietarios: es el punto principal de esta parte del código.
export default function Propietarios() {
 // Estado de nombre: guarda un dato que puede cambiar; setNombre permite actualizarlo.
 const [nombre,setNombre]=useState(''); const [lista,setLista]=useState<Propietario[]>([]);
 const cargar=async()=>{const db=await abrirDB();setLista(await db.getAllAsync<Propietario>('SELECT id,nombre FROM propietarios ORDER BY id DESC'));};
 // Ejecuta esta tarea cuando la pantalla vuelve a estar activa, por ejemplo para recargar datos.
 useFocusEffect(useCallback(()=>{cargar();},[]));
 const guardar=async()=>{if(!nombre.trim())return;const db=await abrirDB();await db.runAsync('INSERT INTO propietarios(nombre) VALUES(?)',nombre.trim());setNombre('');await cargar();};
 // A partir de aquí se construye la parte visual que verá el usuario.
 return <View style={{flex:1,padding:16,gap:10}}><TextInput placeholder="Nombre del propietario" value={nombre} onChangeText={setNombre} style={{borderWidth:1,padding:10}}/><Button title="Guardar propietario" onPress={guardar}/><FlatList data={lista} keyExtractor={p=>String(p.id)} renderItem={({item})=><Text style={{padding:8}}>{item.id}. {item.nombre}</Text>}/></View>;
}

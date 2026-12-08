// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Casa={referencia_catastral:string;direccion:string};
// Componente o función Casas: es el punto principal de esta parte del código.
export default function Casas(){const [ref,setRef]=useState('');const [direccion,setDireccion]=useState('');const [lista,setLista]=useState<Casa[]>([]);const cargar=async()=>{const db=await abrirDB();setLista(await db.getAllAsync<Casa>('SELECT referencia_catastral,direccion FROM casas ORDER BY referencia_catastral'));};useFocusEffect(useCallback(()=>{cargar();},[]));const guardar=async()=>{if(!ref.trim()||!direccion.trim())return;try{const db=await abrirDB();await db.runAsync('INSERT INTO casas(referencia_catastral,direccion) VALUES(?,?)',ref.trim(),direccion.trim());setRef('');setDireccion('');await cargar();}catch{ } };return <View style={{flex:1,padding:16,gap:10}}><TextInput placeholder="Referencia catastral" value={ref} onChangeText={setRef} style={{borderWidth:1,padding:10}}/><TextInput placeholder="Dirección" value={direccion} onChangeText={setDireccion} style={{borderWidth:1,padding:10}}/><Button title="Guardar casa" onPress={guardar}/><FlatList data={lista} keyExtractor={c=>c.referencia_catastral} renderItem={({item})=><Text style={{padding:8}}>{item.referencia_catastral} · {item.direccion}</Text>}/></View>;}

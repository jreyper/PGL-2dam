// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback,useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { FlatList,Text,View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Fila={id:number;nombre:string;casas:string|null};
// Componente o función Relaciones: es el punto principal de esta parte del código.
export default function Relaciones(){const [lista,setLista]=useState<Fila[]>([]);useFocusEffect(useCallback(()=>{(async()=>{const db=await abrirDB();setLista(await db.getAllAsync<Fila>(`SELECT p.id,p.nombre,GROUP_CONCAT(c.referencia_catastral || ' - ' || c.direccion, '; ') AS casas FROM propietarios p LEFT JOIN propietarios_casas pc ON pc.propietario_id=p.id LEFT JOIN casas c ON c.referencia_catastral=pc.casa_ref GROUP BY p.id ORDER BY p.nombre`));})();},[]));return <View style={{flex:1,padding:16}}><FlatList data={lista} keyExtractor={p=>String(p.id)} renderItem={({item})=><View style={{padding:12,marginBottom:8,backgroundColor:'#eef2ff'}}><Text style={{fontWeight:'bold'}}>{item.nombre}</Text><Text>{item.casas||'Sin casas asociadas'}</Text><Text>{JSON.stringify(item)}</Text></View>} ListEmptyComponent={<Text>No hay propietarios</Text>}/></View>;}

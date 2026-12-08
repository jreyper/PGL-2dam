// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Button, FlatList, Switch, Text, TextInput, View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Producto = { id: number; nombre: string; precio: number; stock: number; descontinuado: number; categoria: string | null };
// Componente o función Productos: es el punto principal de esta parte del código.
export default function Productos() {
  // Estado de nombre: guarda un dato que puede cambiar; setNombre permite actualizarlo.
  const [nombre, setNombre] = useState(''); const [precio, setPrecio] = useState(''); const [stock, setStock] = useState(''); const [descontinuado, setDescontinuado] = useState(false);
  // Estado de categoriaId: guarda un dato que puede cambiar; setCategoriaId permite actualizarlo.
  const [categoriaId, setCategoriaId] = useState<number | null>(null); const [categorias, setCategorias] = useState<{id:number;nombre:string}[]>([]);
  // Estado de productos: guarda un dato que puede cambiar; setProductos permite actualizarlo.
  const [productos, setProductos] = useState<Producto[]>([]); const [filtro, setFiltro] = useState(''); const [min, setMin] = useState(''); const [max, setMax] = useState(''); const [asc, setAsc] = useState(false);
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const cargar = async () => { const db = await abrirDB(); setCategorias(await db.getAllAsync<{ id: number; nombre: string }>('SELECT id, nombre FROM categorias ORDER BY nombre')); const valores = await db.getAllAsync<Producto>(`SELECT p.id,p.nombre,p.precio,p.stock,p.descontinuado,c.nombre AS categoria FROM productos p LEFT JOIN categorias c ON c.id=p.categoria_id WHERE p.nombre LIKE ? AND p.precio >= ? AND p.precio <= ? ORDER BY p.nombre ${asc ? 'ASC' : 'DESC'}`, `%${filtro}%`, min === '' ? 0 : Number(min), max === '' ? 999999 : Number(max)); setProductos(valores); };
  // Ejecuta esta tarea cuando la pantalla vuelve a estar activa, por ejemplo para recargar datos.
  useFocusEffect(useCallback(() => { cargar(); }, [filtro, min, max, asc]));
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const guardar = async () => { if (!nombre.trim() || precio === '' || stock === '') return; const db = await abrirDB(); await db.runAsync('INSERT INTO productos (nombre,precio,stock,descontinuado,categoria_id) VALUES (?,?,?,?,?)', nombre.trim(), Number(precio), Number(stock), descontinuado ? 1 : 0, categoriaId); setNombre(''); setPrecio(''); setStock(''); await cargar(); };
  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const siguienteCategoria = () => { if (!categorias.length) return; const actual = categorias.findIndex(c => c.id === categoriaId); setCategoriaId(categorias[(actual + 1) % categorias.length].id); };
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, padding: 12, gap: 8 }}>
    <Text style={{ fontWeight: 'bold' }}>Nuevo producto</Text><TextInput placeholder="Nombre" value={nombre} onChangeText={setNombre} style={{ borderWidth: 1, padding: 8 }} />
    <TextInput placeholder="Precio" keyboardType="decimal-pad" value={precio} onChangeText={setPrecio} style={{ borderWidth: 1, padding: 8 }} /><TextInput placeholder="Stock" keyboardType="numeric" value={stock} onChangeText={setStock} style={{ borderWidth: 1, padding: 8 }} />
    <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text>Descontinuado</Text><Switch value={descontinuado} onValueChange={setDescontinuado} /></View>
    <Button title={categoriaId ? `Categoría: ${categorias.find(c => c.id === categoriaId)?.nombre || 'Elegida'}` : 'Sin categoría · Elegir categoría'} onPress={siguienteCategoria} /><Button title="Guardar producto" onPress={guardar} />
    <Text style={{ fontWeight: 'bold' }}>Buscar productos</Text><TextInput placeholder="Nombre contiene..." value={filtro} onChangeText={setFiltro} style={{ borderWidth: 1, padding: 7 }} />
    <View style={{ flexDirection: 'row', gap: 8 }}><TextInput placeholder="Precio mín." keyboardType="decimal-pad" value={min} onChangeText={setMin} style={{ flex: 1, borderWidth: 1, padding: 7 }} /><TextInput placeholder="Precio máx." keyboardType="decimal-pad" value={max} onChangeText={setMax} style={{ flex: 1, borderWidth: 1, padding: 7 }} /></View>
    <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text>Orden ascendente</Text><Switch value={asc} onValueChange={setAsc} /></View>
    <FlatList data={productos} keyExtractor={p => String(p.id)} renderItem={({ item }) => <Text style={{ padding: 7 }}>{item.nombre} · {item.precio} € · Stock: {item.stock} · {item.categoria || 'Sin categoría'}</Text>} ListEmptyComponent={<Text>No hay productos</Text>} />
  </View>;
}

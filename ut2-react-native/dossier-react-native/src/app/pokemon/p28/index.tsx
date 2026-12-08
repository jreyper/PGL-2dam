// Pantalla de la Pokédex: muestra o consulta la información de los Pokémon.
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { obtenerLista, PokemonResumen } from '../../../api/pokemon';
// Componente o función PokemonLista: es el punto principal de esta parte del código.
export default function PokemonLista() {
  // Estado de lista: guarda un dato que puede cambiar; setLista permite actualizarlo.
  const [lista, setLista] = useState<PokemonResumen[]>([]);
  // Estado de cargando: guarda un dato que puede cambiar; setCargando permite actualizarlo.
  const [cargando, setCargando] = useState(true);
  // Estado de error: guarda un dato que puede cambiar; setError permite actualizarlo.
  const [error, setError] = useState('');
  // Este efecto ejecuta una tarea al mostrarse el componente o cuando cambian sus dependencias.
  useEffect(() => { obtenerLista().then(setLista).catch(e => setError(e.message)).finally(() => setCargando(false)); }, []);
  // Comprueba esta condición y muestra una respuesta antes de continuar.
  if (cargando) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error) return <Text style={{ padding: 20 }}>{error}</Text>;
  if (!lista.length) return <Text>No hay Pokémon</Text>;
  return <FlatList data={lista} keyExtractor={item => item.name} numColumns={2} contentContainerStyle={{ padding: 10 }}
    renderItem={({ item, index }) => <Pressable onPress={() => router.push({ pathname: '/pokemon/p28/detalle', params: { nombre: item.name } })} style={{ flex: 1, alignItems: 'center', margin: 6, padding: 12, backgroundColor: '#f1f5f9', borderRadius: 10 }}>
      <Image source={{ uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png` }} style={{ width: 90, height: 90 }} /><Text>{item.name}</Text>
    </Pressable>} />;
}

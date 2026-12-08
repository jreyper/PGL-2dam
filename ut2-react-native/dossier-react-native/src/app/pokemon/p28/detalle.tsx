// Pantalla de la Pokédex: muestra o consulta la información de los Pokémon.
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Image, Text, View } from 'react-native';
import { obtenerPokemon } from '../../../api/pokemon';
// Componente o función PokemonDetalle: es el punto principal de esta parte del código.
export default function PokemonDetalle() {
  const { nombre } = useLocalSearchParams<{ nombre: string }>();
  // Estado de pokemon: guarda un dato que puede cambiar; setPokemon permite actualizarlo.
  const [pokemon, setPokemon] = useState<any>(null);
  // Estado de error: guarda un dato que puede cambiar; setError permite actualizarlo.
  const [error, setError] = useState('');
  // Este efecto ejecuta una tarea al mostrarse el componente o cuando cambian sus dependencias.
  useEffect(() => { if (nombre) obtenerPokemon(nombre).then(setPokemon).catch(e => setError(e.message)); }, [nombre]);
  // Comprueba esta condición y muestra una respuesta antes de continuar.
  if (error) return <Text style={{ padding: 20 }}>{error}</Text>;
  if (!pokemon) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
    <Image source={{ uri: pokemon.sprites.front_default }} style={{ width: 180, height: 180 }} /><Text style={{ fontSize: 26, fontWeight: 'bold' }}>{pokemon.name}</Text><Text>Altura: {pokemon.height}</Text><Text>Peso: {pokemon.weight}</Text><Text>Experiencia: {pokemon.base_experience ?? 'No disponible'}</Text>
  </View>;
}

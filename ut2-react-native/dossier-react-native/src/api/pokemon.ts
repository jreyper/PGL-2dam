// Conexión con la API de Pokémon: estas funciones hacen las peticiones y devuelven los datos.
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
export type PokemonResumen = { name: string; url: string };
export async function obtenerLista(): Promise<PokemonResumen[]> {
  const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=30');
  if (!respuesta.ok) throw new Error('No se pudo cargar la lista');
  const datos = await respuesta.json();
  return datos.results;
}
export async function obtenerPokemon(nombre: string) {
  const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);
  if (!respuesta.ok) throw new Error('No se encontró el Pokémon');
  return await respuesta.json();
}

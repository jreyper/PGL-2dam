// Pantalla o navegación de la sección [id]: organiza el contenido que se muestra al usuario.
import { useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';
const mascotas: Record<string, { nombre: string; tipo: string; edad: string; descripcion: string }> = {
  '1': { nombre: 'Luna', tipo: 'Perro', edad: '3 años', descripcion: 'Le gusta pasear.' },
  '2': { nombre: 'Milo', tipo: 'Gato', edad: '2 años', descripcion: 'Es muy tranquilo.' },
  '3': { nombre: 'Nala', tipo: 'Conejo', edad: '1 año', descripcion: 'Le encanta la zanahoria.' },
};
// Componente o función DetalleMascota: es el punto principal de esta parte del código.
export default function DetalleMascota() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const mascota = mascotas[id];
  // Comprueba esta condición y muestra una respuesta antes de continuar.
  if (!mascota) return <Text>Mascota no encontrada</Text>;
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 }}>
    <Text style={{ fontSize: 26, fontWeight: 'bold' }}>{mascota.nombre}</Text><Text>Tipo: {mascota.tipo}</Text><Text>Edad: {mascota.edad}</Text><Text>{mascota.descripcion}</Text>
  </View>;
}

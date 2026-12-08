// Pantalla de inicio: muestra los accesos para entrar en las distintas prácticas.
import { router } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
// Datos iniciales que utiliza esta pantalla.
const mascotas = [
  { id: '1', nombre: 'Luna', tipo: 'Perro', edad: '3 años', descripcion: 'Le gusta pasear.' },
  { id: '2', nombre: 'Milo', tipo: 'Gato', edad: '2 años', descripcion: 'Es muy tranquilo.' },
  { id: '3', nombre: 'Nala', tipo: 'Conejo', edad: '1 año', descripcion: 'Le encanta la zanahoria.' },
];
// Componente o función Mascotas: es el punto principal de esta parte del código.
export default function Mascotas() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <FlatList data={mascotas} keyExtractor={item => item.id} contentContainerStyle={{ padding: 16, gap: 12 }}
    renderItem={({ item }) => <Pressable onPress={() => router.push({ pathname: '/drawer/p26/[id]', params: { id: item.id } })} style={{ padding: 18, backgroundColor: '#e3f2fd', borderRadius: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.nombre}</Text><Text>{item.tipo}</Text>
    </Pressable>} />;
}

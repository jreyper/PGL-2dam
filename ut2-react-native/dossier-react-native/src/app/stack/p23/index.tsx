// Pantalla de inicio: muestra los accesos para entrar en las distintas prácticas.
import { View, Text, FlatList, Pressable, Button } from 'react-native';
import { router } from 'expo-router';
import { useTareas } from './TareasContext';

// Componente o función ListaTareas: es el punto principal de esta parte del código.
export default function ListaTareas() {
  const { tareas, setTareas } = useTareas();

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const alternar = (id: number) =>
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const eliminar = (id: number) =>
    setTareas((prev) => prev.filter((t) => t.id !== id));

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="+ Nueva Tarea" onPress={() => router.push('/stack/p23/editar')} />
      
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 16 }}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 }}>
            <Pressable onPress={() => alternar(item.id)}>
              <Text style={{ fontSize: 22 }}>
                {item.completada ? '✅' : '⬜'}
              </Text>
            </Pressable>

            <Text
              onPress={() => router.push({ pathname: '/stack/p23/editar', params: { id: item.id } })}
              style={{
                flex: 1,
                fontSize: 16,
                textDecorationLine: item.completada ? 'line-through' : 'none',
                color: item.completada ? 'gray' : 'black',
              }}
            >
              {item.texto}
            </Text>

            <Pressable onPress={() => eliminar(item.id)}>
              <Text style={{ fontSize: 20 }}>🗑️</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

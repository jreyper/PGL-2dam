// Pantalla de inicio: muestra los accesos para entrar en las distintas prácticas.
import { router } from 'expo-router';
import { Button, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

// Componente o función TareasScreen: es el punto principal de esta parte del código.
export default function TareasScreen() {
  const { tareas, setTareas } = useTareas();

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const alternar = (id: number) =>
    setTareas(t => t.map(x => (x.id === id ? { ...x, completada: !x.completada } : x)));

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const borrar = (id: number) =>
    setTareas(t => t.filter(x => x.id !== id));

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Añadir tarea" onPress={() => router.push('/drawer/p24/tareas/detalle')} />

      <FlatList
        data={tareas}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 }}>
            <TouchableOpacity onPress={() => alternar(item.id)} style={{ flex: 1 }}>
              <Text style={{ textDecorationLine: item.completada ? 'line-through' : 'none' }}>
                {item.completada ? '[✓] ' : '[ ] '}
                {item.texto}
              </Text>
            </TouchableOpacity>

            <Button
              title="Editar"
              onPress={() => router.push({ pathname: '/drawer/p24/tareas/detalle', params: { id: item.id } })}
            />
            <Button title="X" color="red" onPress={() => borrar(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

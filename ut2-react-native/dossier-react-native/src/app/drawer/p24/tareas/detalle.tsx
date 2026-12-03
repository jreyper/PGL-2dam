import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

export default function DetalleScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();

  const existente = tareas.find(t => t.id === Number(id));
  const [texto, setTexto] = useState(existente ? existente.texto : '');

  const guardar = () => {
    if (!texto.trim()) return;
    if (existente) {
      setTareas(t => t.map(x => (x.id === existente.id ? { ...x, texto } : x)));
    } else {
      setTareas(t => [...t, { id: Date.now(), texto, completada: false }]);
    }
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <TextInput
        value={texto}
        onChangeText={setTexto}
        placeholder="Escribe la tarea"
        style={{ borderWidth: 1, padding: 10 }}
      />
      <Button title="Guardar" onPress={guardar} />
    </View>
  );
}

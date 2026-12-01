import { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTareas } from './TareasContext';

export default function EditarTarea() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();

  const tareaExistente = tareas.find((t) => t.id === Number(id));
  const [texto, setTexto] = useState(tareaExistente ? tareaExistente.texto : '');

  const guardar = () => {
    if (!texto.trim()) return;
    if (tareaExistente) {
      setTareas((prev) =>
        prev.map((t) => (t.id === tareaExistente.id ? { ...t, texto } : t))
      );
    } else {
      setTareas((prev) => [...prev, { id: Date.now(), texto, completada: false }]);
    }
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <TextInput
        value={texto}
        onChangeText={setTexto}
        placeholder="Escribe la tarea..."
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 6 }}
      />
      <Button title="Guardar" onPress={guardar} />
    </View>
  );
}

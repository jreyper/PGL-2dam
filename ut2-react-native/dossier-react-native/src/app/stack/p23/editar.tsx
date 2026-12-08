// Pantalla o navegación de la sección editar: organiza el contenido que se muestra al usuario.
import { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTareas } from './TareasContext';

// Componente o función EditarTarea: es el punto principal de esta parte del código.
export default function EditarTarea() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();

  const tareaExistente = tareas.find((t) => t.id === Number(id));
  // Estado de texto: guarda un dato que puede cambiar; setTexto permite actualizarlo.
  const [texto, setTexto] = useState(tareaExistente ? tareaExistente.texto : '');

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const guardar = () => {
    // Comprueba esta condición y muestra una respuesta antes de continuar.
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

  // A partir de aquí se construye la parte visual que verá el usuario.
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

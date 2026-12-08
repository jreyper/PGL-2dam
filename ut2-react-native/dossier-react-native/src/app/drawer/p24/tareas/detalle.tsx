// Pantalla o navegación de la sección detalle: organiza el contenido que se muestra al usuario.
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import { useTareas } from '../../../../context/TareasContext';

// Componente o función DetalleScreen: es el punto principal de esta parte del código.
export default function DetalleScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tareas, setTareas } = useTareas();

  const existente = tareas.find(t => t.id === Number(id));
  // Estado de texto: guarda un dato que puede cambiar; setTexto permite actualizarlo.
  const [texto, setTexto] = useState(existente ? existente.texto : '');

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const guardar = () => {
    // Comprueba esta condición y muestra una respuesta antes de continuar.
    if (!texto.trim()) return;
    if (existente) {
      setTareas(t => t.map(x => (x.id === existente.id ? { ...x, texto } : x)));
    } else {
      setTareas(t => [...t, { id: Date.now(), texto, completada: false }]);
    }
    router.back();
  };

  // A partir de aquí se construye la parte visual que verá el usuario.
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

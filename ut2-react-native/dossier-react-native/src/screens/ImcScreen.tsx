// Pantalla de la práctica: ImcScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import CardPersona from '../components/CardPersona';

// Componente o función ImcScreen: es el punto principal de esta parte del código.
export default function ImcScreen() {
  // Estado de tarjetas: guarda un dato que puede cambiar; setTarjetas permite actualizarlo.
  const [tarjetas, setTarjetas] = useState<string[]>(['1']);
  // Estado de siguienteId: guarda un dato que puede cambiar; setSiguienteId permite actualizarlo.
  const [siguienteId, setSiguienteId] = useState(2);

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const agregarTarjeta = () => {
    setTarjetas(actual => [...actual, String(siguienteId)]);
    setSiguienteId(id => id + 1);
  };

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const eliminarTarjeta = (id: string) => {
    setTarjetas(actual => actual.filter(item => item !== id));
  };

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.pantalla}>
      <View style={styles.cabecera}>
        <Text style={styles.titulo}>Cálculo de IMC</Text>
        <Button title="+" onPress={agregarTarjeta} />
      </View>

      <ScrollView contentContainerStyle={styles.lista}>
        {tarjetas.map(id => (
          <CardPersona key={id} id={id} onEliminar={eliminarTarjeta} />
        ))}
      </ScrollView>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  pantalla: { flex: 1, padding: 20, paddingTop: 48, gap: 12 },
  cabecera: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titulo: { fontSize: 20, fontWeight: 'bold' },
  lista: { gap: 12, paddingBottom: 20 },
});

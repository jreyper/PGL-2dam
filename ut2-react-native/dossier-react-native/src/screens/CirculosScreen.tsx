// Pantalla de la práctica: CirculosScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Componente o función CirculosScreen: es el punto principal de esta parte del código.
export default function CirculosScreen() {
  // Estado de colores: guarda un dato que puede cambiar; setColores permite actualizarlo.
  const [colores, setColores] = useState<string[]>([]);
  // Estado de esWrap: guarda un dato que puede cambiar; setEsWrap permite actualizarlo.
  const [esWrap, setEsWrap] = useState(true);
  // Estado de esRow: guarda un dato que puede cambiar; setEsRow permite actualizarlo.
  const [esRow, setEsRow] = useState(true);

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const agregarCirculo = () => {
    const r = Math.min(255, Math.floor(Math.random() * 256));
    const g = Math.min(255, Math.floor(Math.random() * 256));
    const b = Math.min(255, Math.floor(Math.random() * 256));
    setColores(prev => [...prev, `rgb(${r}, ${g}, ${b})`]);
  };

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.contenedor}>
      <View style={styles.controles}>
        <TouchableOpacity style={styles.botonAgregar} onPress={agregarCirculo}>
          <Text style={styles.textoBoton}>AGREGAR CÍRCULO</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonWrap} onPress={() => setEsWrap(w => !w)}>
          <Text style={styles.textoBoton}>
            {esWrap ? 'wrap. Pulse para cambiar' : 'nowrap. Pulse para cambiar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonRow} onPress={() => setEsRow(r => !r)}>
          <Text style={styles.textoBoton}>
            {esRow ? 'row. Pulse para cambiar' : 'column. Pulse para cambiar'}
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.escenario,
          {
            flexDirection: esRow ? 'row' : 'column',
            flexWrap: esWrap ? 'wrap' : 'nowrap',
          },
        ]}
      >
        {colores.map((color, index) => (
          <View key={index} style={[styles.circulo, { backgroundColor: color }]}>
            <Text style={styles.textoCirculo}>C {index + 1}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#b0b0b0',
  },
  controles: {
    gap: 6,
    marginBottom: 12,
  },
  botonAgregar: {
    backgroundColor: '#2196f3',
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
  },
  botonWrap: {
    backgroundColor: '#a52a2a',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  botonRow: {
    backgroundColor: '#ffa000',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  escenario: {
    flex: 1,
    backgroundColor: '#d3d3d3',
    padding: 12,
    gap: 10,
  },
  circulo: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    borderWidth: 2,
    borderColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCirculo: {
    color: '#444',
    fontSize: 12,
    fontWeight: '600',
  },
});

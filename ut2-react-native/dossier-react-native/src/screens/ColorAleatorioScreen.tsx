// Pantalla de la práctica: ColorAleatorioScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';

// Datos iniciales que utiliza esta pantalla.
const COLORES = ['lightblue', 'lightgreen', 'lightpink', 'lightyellow', 'lavender', 'peachpuff'];

// Componente o función ColorAleatorioScreen: es el punto principal de esta parte del código.
export default function ColorAleatorioScreen() {
  // Estado de fondo: guarda un dato que puede cambiar; setFondo permite actualizarlo.
  const [fondo, setFondo] = useState('white');

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const proponerColor = () => {
    const indice = Math.floor(Math.random() * COLORES.length);
    const colorPropuesto = COLORES[indice];

    Alert.alert(
      'Cambiar color',
      `¿Quieres aplicar el color "${colorPropuesto}" al fondo?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Aceptar', onPress: () => setFondo(colorPropuesto) },
      ]
    );
  };

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={[styles.pantalla, { backgroundColor: fondo }]}>
      <Text style={styles.texto}>Color actual: {fondo}</Text>
      <Button title="Cambiar de color" onPress={proponerColor} />
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  pantalla: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  texto: { fontSize: 18, fontWeight: 'bold' },
});

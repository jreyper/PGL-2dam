// Pantalla de la práctica: IntroducirColor. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import {
  Alert,
  Button,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  View,
  processColor,
} from 'react-native';

// Componente o función IntroducirColorScreen: es el punto principal de esta parte del código.
export default function IntroducirColorScreen() {
  // Estado de fondo: guarda un dato que puede cambiar; setFondo permite actualizarlo.
  const [fondo, setFondo] = useState('white');
  // Estado de visible: guarda un dato que puede cambiar; setVisible permite actualizarlo.
  const [visible, setVisible] = useState(false);
  // Estado de colorEscrito: guarda un dato que puede cambiar; setColorEscrito permite actualizarlo.
  const [colorEscrito, setColorEscrito] = useState('lightblue');

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const aceptarColor = () => {
    const color = colorEscrito.trim().toLowerCase();

    if (color !== '' && processColor(color) != null) {
      setFondo(color);
      setVisible(false);
    } else {
      Alert.alert('Color no válido', 'Introduce un color CSS o código HEX válido.');
    }
  };

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={[styles.pantalla, { backgroundColor: fondo }]}>
      <Text style={styles.texto}>Color actual: {fondo}</Text>
      <Button title="Cambiar de color" onPress={() => setVisible(true)} />

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialogo}>
            <TextInput
              style={styles.input}
              value={colorEscrito}
              onChangeText={setColorEscrito}
              placeholder="Color CSS"
              autoCapitalize="none"
            />
            <Button title="Cancelar" onPress={() => setVisible(false)} />
            <Button title="Aceptar" onPress={aceptarColor} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  pantalla: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  texto: { fontSize: 18, fontWeight: 'bold' },
  overlay: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0008' },
  dialogo: { padding: 20, backgroundColor: 'white', borderRadius: 12, gap: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 8 },
});

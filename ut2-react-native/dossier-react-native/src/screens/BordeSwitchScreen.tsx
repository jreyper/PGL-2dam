// Pantalla de la práctica: BordeSwitchScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

// Componente o función BordeSwitchScreen: es el punto principal de esta parte del código.
export default function BordeSwitchScreen() {
  // Estado de activo: guarda un dato que puede cambiar; setActivo permite actualizarlo.
  const [activo, setActivo] = useState(false);

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={[styles.pantalla, activo && styles.bordeRojo]}>
      <Text style={styles.texto}>
        Borde: {activo ? 'Activado' : 'Desactivado'}
      </Text>
      <Switch
        value={activo}
        onValueChange={setActivo}
        thumbColor={activo ? 'orange' : 'brown'}
      />
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  pantalla: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  bordeRojo: { borderWidth: 6, borderColor: 'red' },
  texto: { fontSize: 18, fontWeight: 'bold' },
});

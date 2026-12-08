// Pantalla de la práctica: InicioScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

// Componente o función Index: es el punto principal de esta parte del código.
export default function Index() {
  // Estado de contador: guarda un dato que puede cambiar; setContador permite actualizarlo.
  const [contador, setContador] = useState(0);
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.pantalla}>
      <View style={styles.caja}>
        <Text style={styles.texto}>Contador: {contador}</Text>
        <View style={styles.botones}>
          <Button
            title="Decrementar"
            color="#d9534f"
            onPress={() => setContador(n => n - 1)}
          />
          <Button
            title="Incrementar"
            color="#5cb85c"
            onPress={() => setContador(n => n + 1)}
          />
        </View>
      </View>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  pantalla: {
    alignItems: 'center',
    backgroundColor: 'lightpink',
    flex: 1,
    justifyContent: 'center',
  },
  caja: {
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    borderColor: '#0284c7',
    borderRadius: 20,
    borderWidth: 3,
    padding: 25,
    gap: 15,
  },
  texto: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  botones: {
    flexDirection: 'row',
    gap: 15,
  },
});
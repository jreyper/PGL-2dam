// Pantalla de la práctica: PrimeraPantallaScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { router } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

// Componente o función PrimeraPantallaScreen: es el punto principal de esta parte del código.
export default function PrimeraPantallaScreen() {
  // Estado de nombre: guarda un dato que puede cambiar; setNombre permite actualizarlo.
  const [nombre, setNombre] = useState('Aquilino');

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Primera Pantalla</Text>

      <Button title="Ir a Segunda" onPress={() => router.push('/stack/p21/segunda')} />

      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre de usuario"
      />
      <Button
        title="Ir a Tercera con parámetro"
        onPress={() =>
          router.push({
            pathname: '/stack/p21/tercera',
            params: { userName: nombre },
          })
        }
      />
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14, backgroundColor: '#fff' },
  titulo: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
});

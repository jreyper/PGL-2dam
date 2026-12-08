// Pantalla de la práctica: PrincipalScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { StyleSheet, Text, View } from 'react-native';
import Caja from '../components/Caja';

// Componente o función PrincipalScreen: es el punto principal de esta parte del código.
export default function PrincipalScreen() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Contenedor Principal</Text>
      <View style={styles.escenario}>
        <Caja nombre="Caja 1" bg="#e53935" />
        <Caja nombre="Caja 2" bg="#1e88e5" />
        <Caja nombre="Caja 3" bg="#43a047" />
      </View>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  escenario: {
    flex: 1,
    gap: 10,
  },
});

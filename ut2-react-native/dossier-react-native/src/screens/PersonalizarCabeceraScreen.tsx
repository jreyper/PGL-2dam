// Pantalla de la práctica: PersonalizarCabeceraScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { View, Text } from 'react-native';

// Componente o función Pantalla2: es el punto principal de esta parte del código.
export default function Pantalla2() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Segunda pantalla (usa el gesto de atrás en Android)</Text>
    </View>
  );
}

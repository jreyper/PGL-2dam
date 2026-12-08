// Componente reutilizable: TeclaCalculadora. Se puede usar desde distintas pantallas para no repetir código.
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Props = {
  etiqueta: string;
  onPress: (valor: string) => void;
  colorFondo?: string;
  colorTexto?: string;
  dobleAncho?: boolean;
};

// Componente o función TeclaCalculadora: es el punto principal de esta parte del código.
export default function TeclaCalculadora({
  etiqueta,
  onPress,
  colorFondo = '#333333',
  colorTexto = '#ffffff',
  dobleAncho = false,
}: Props) {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <TouchableOpacity
      style={[
        styles.tecla,
        { backgroundColor: colorFondo, flex: dobleAncho ? 2 : 1 },
      ]}
      onPress={() => onPress(etiqueta)}
    >
      <Text style={[styles.texto, { color: colorTexto }]}>{etiqueta}</Text>
    </TouchableOpacity>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  tecla: {
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  texto: {
    fontSize: 26,
    fontWeight: '600',
  },
});

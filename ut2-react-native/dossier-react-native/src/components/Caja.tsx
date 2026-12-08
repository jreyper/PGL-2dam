// Componente reutilizable: Caja. Se puede usar desde distintas pantallas para no repetir código.
import { StyleSheet, Text, View } from 'react-native';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Props = {
    nombre: string;
    bg?: string;
};

// Componente o función Caja: es el punto principal de esta parte del código.
export default function Caja({ nombre, bg = 'green' }: Props) {
    // A partir de aquí se construye la parte visual que verá el usuario.
    return (
        <View style={[styles.caja, { backgroundColor: bg }]}>
            <Text style={styles.texto}>{nombre}</Text>
        </View>
    );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
    caja: {
        height: 100,
        width: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    texto: {
        color: '#fff',
        fontWeight: 'bold',
    },
});

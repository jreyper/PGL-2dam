// Pantalla de la práctica: AlineacionImagenesScreen. Aquí se muestra la interfaz y se gestiona su comportamiento.
import { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type JustifyTipo = 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type AlignTipo = 'flex-start' | 'flex-end' | 'center' | 'stretch';

// Datos iniciales que utiliza esta pantalla.
const VALORES_JUSTIFY: JustifyTipo[] = [
  'flex-start',
  'flex-end',
  'center',
  'space-between',
  'space-around',
  'space-evenly',
];

// Componente o función AlineacionImagenesScreen: es el punto principal de esta parte del código.
export default function AlineacionImagenesScreen() {
  // Estado de textoInput: guarda un dato que puede cambiar; setTextoInput permite actualizarlo.
  const [textoInput, setTextoInput] = useState('center');
  // Estado de justify: guarda un dato que puede cambiar; setJustify permite actualizarlo.
  const [justify, setJustify] = useState<JustifyTipo>('center');
  // Estado de align: guarda un dato que puede cambiar; setAlign permite actualizarlo.
  const [align, setAlign] = useState<AlignTipo>('center');

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const manejarCambioJustify = (texto: string) => {
    setTextoInput(texto);
    const limpio = texto.trim().toLowerCase() as JustifyTipo;
    if (VALORES_JUSTIFY.includes(limpio)) {
      setJustify(limpio);
    }
  };

  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Escribe justifyContent válido:</Text>
      <TextInput
        style={styles.input}
        placeholder="center, space-between, space-around..."
        value={textoInput}
        onChangeText={manejarCambioJustify}
        autoCapitalize="none"
      />

      <Text style={styles.label}>Selecciona alignItems:</Text>
      <View style={styles.filaBotones}>
        {(['flex-start', 'center', 'flex-end'] as AlignTipo[]).map(opcion => (
          <TouchableOpacity
            key={opcion}
            style={[styles.boton, align === opcion && styles.botonActivo]}
            onPress={() => setAlign(opcion)}
          >
            <Text style={styles.textoBoton}>{opcion}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.estado}>
        Activo → justify: <Text style={styles.bold}>{justify}</Text> | align: <Text style={styles.bold}>{align}</Text>
      </Text>

      <View
        style={[
          styles.escenario,
          {
            justifyContent: justify,
            alignItems: align,
            flexWrap: 'nowrap',
          },
        ]}
      >
        <Image source={require('../../assets/img/castor.jpg')} style={styles.imagen} />
        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEoXddWp7mhAU0eIGdLG4tyeSSfI5X8gt_u4KKDL9ySTj_Knw8I9JnmiX-&s=10' }} style={styles.imagen} />
        <Image source={{ uri: 'https://www.worldanimalprotection.org/cdn-cgi/image/width=1280,format=auto/contentassets/eabadb4cc42f4ead94ad58cd187af23b/1024896.jpeg' }} style={styles.imagen} />
      </View>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  label: {
    fontWeight: '600',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  filaBotones: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  boton: {
    flex: 1,
    backgroundColor: '#78909c',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  botonActivo: {
    backgroundColor: '#0288d1',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  estado: {
    backgroundColor: '#eceff1',
    padding: 8,
    borderRadius: 6,
    marginBottom: 12,
    textAlign: 'center',
  },
  bold: {
    fontWeight: 'bold',
  },
  escenario: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#37474f',
    borderRadius: 10,
    padding: 8,
  },
  imagen: {
    width: 65,
    height: 65,
    borderRadius: 8,
  },
});

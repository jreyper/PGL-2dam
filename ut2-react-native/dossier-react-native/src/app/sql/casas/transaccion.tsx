// Pantalla de la práctica de SQLite: permite realizar operaciones con los datos guardados.
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Button, FlatList, Text, TextInput, View } from 'react-native';
import { abrirDB } from '../../../db/database';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Casa = { referencia_catastral: string; direccion: string };

export async function saveAtOnce(casas: Casa[]) {
  const db = await abrirDB();
  await db.withExclusiveTransactionAsync(async tx => {
    for (const casa of casas) {
      await tx.runAsync('INSERT INTO casas(referencia_catastral,direccion) VALUES(?,?)', casa.referencia_catastral, casa.direccion);
    }
  });
}

// Componente o función Transaccion: es el punto principal de esta parte del código.
export default function Transaccion() {
  // Estado de ref: guarda un dato que puede cambiar; setRef permite actualizarlo.
  const [ref, setRef] = useState('CASA-100');
  // Estado de direccion: guarda un dato que puede cambiar; setDireccion permite actualizarlo.
  const [direccion, setDireccion] = useState('Dirección de prueba');
  // Estado de mensaje: guarda un dato que puede cambiar; setMensaje permite actualizarlo.
  const [mensaje, setMensaje] = useState('');
  // Estado de casas: guarda un dato que puede cambiar; setCasas permite actualizarlo.
  const [casas, setCasas] = useState<Casa[]>([]);
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const cargar = async () => {
    const db = await abrirDB();
    setCasas(await db.getAllAsync<Casa>('SELECT referencia_catastral,direccion FROM casas ORDER BY referencia_catastral'));
  };
  // Ejecuta esta tarea cuando la pantalla vuelve a estar activa, por ejemplo para recargar datos.
  useFocusEffect(useCallback(() => { cargar(); }, []));
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const guardar = async (repetir: boolean) => {
    // Datos iniciales que utiliza esta pantalla.
    const datos: Casa[] = [
      { referencia_catastral: ref, direccion },
      { referencia_catastral: repetir ? ref : `${ref}-2`, direccion },
    ];
    try {
      await saveAtOnce(datos);
      setMensaje('Se han guardado todas las casas');
    } catch {
      setMensaje('Error controlado: la transacción se ha cancelado');
    }
    await cargar();
  };
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <TextInput placeholder="Referencia" value={ref} onChangeText={setRef} style={{ borderWidth: 1, padding: 10 }} />
      <TextInput placeholder="Dirección" value={direccion} onChangeText={setDireccion} style={{ borderWidth: 1, padding: 10 }} />
      <Button title="Guardar dos casas" onPress={() => guardar(false)} />
      <Button title="Provocar error (referencia duplicada)" onPress={() => guardar(true)} />
      <Text>{mensaje}</Text>
      <Text style={{ fontWeight: 'bold' }}>Casas guardadas en SQLite</Text>
      <FlatList data={casas} keyExtractor={item => item.referencia_catastral} renderItem={({ item }) => <Text style={{ padding: 6 }}>{item.referencia_catastral} · {item.direccion}</Text>} />
    </View>
  );
}

// Componente reutilizable: UbicacionScreen. Se puede usar desde distintas pantallas para no repetir código.
import { useState } from 'react';
import { Button, FlatList, Text, View } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type Posicion = { latitude: number; longitude: number; timestamp: number };
const CLAVE = 'historialUbicaciones';
// Componente o función UbicacionScreen: es el punto principal de esta parte del código.
export default function UbicacionScreen({ historial = false }: { historial?: boolean }) {
  // Estado de mensaje: guarda un dato que puede cambiar; setMensaje permite actualizarlo.
  const [mensaje, setMensaje] = useState('');
  // Estado de posiciones: guarda un dato que puede cambiar; setPosiciones permite actualizarlo.
  const [posiciones, setPosiciones] = useState<Posicion[]>([]);
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const obtener = async () => {
    try {
      const permiso = await Location.requestForegroundPermissionsAsync();
      // Comprueba esta condición y muestra una respuesta antes de continuar.
      if (permiso.status !== 'granted') { setMensaje('Permiso de ubicación rechazado'); return; }
      const actual = await Location.getCurrentPositionAsync({});
      const nueva = { latitude: actual.coords.latitude, longitude: actual.coords.longitude, timestamp: Date.now() };
      if (historial) {
        const guardadas = await AsyncStorage.getItem(CLAVE);
        const lista: Posicion[] = guardadas ? JSON.parse(guardadas) : [];
        lista.push(nueva);
        await AsyncStorage.setItem(CLAVE, JSON.stringify(lista));
      }
      setMensaje(`Guardada: ${nueva.latitude}, ${nueva.longitude}`);
    } catch { setMensaje('No se pudo obtener o guardar la ubicación'); }
  };
  // Función asíncrona: permite esperar operaciones como consultas a la base de datos o peticiones.
  const cargarHistorial = async () => {
    try { const texto = await AsyncStorage.getItem(CLAVE); setPosiciones(texto ? JSON.parse(texto) : []); }
    catch { setMensaje('No se pudo leer el historial'); }
  };
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1, padding: 20, gap: 14 }}>
    <Button title="Solicitar permiso y obtener ubicación" onPress={obtener} />
    <Text>{mensaje}</Text>
    {historial && <><Button title="Historial" onPress={cargarHistorial} /><FlatList data={posiciones} keyExtractor={item => String(item.timestamp)} renderItem={({ item }) => <Text style={{ padding: 8 }}>Lat: {item.latitude} · Lon: {item.longitude} · {new Date(item.timestamp).toLocaleString()}</Text>} ListEmptyComponent={<Text>No hay posiciones guardadas</Text>} /></>}
  </View>;
}

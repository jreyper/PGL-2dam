// Pantalla de inicio: muestra los accesos para entrar en las distintas prácticas.
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

// Componente o función Index: es el punto principal de esta parte del código.
export default function Index() {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.titulo}>Prácticas de React Native con Expo</Text>
      
      <Link href="/practica01" style={styles.enlace}>Práctica 1 · Hola mundo</Link>
      <Link href="/practica02" style={styles.enlace}>Práctica 2 · Contador con dos botones</Link>
      <Link href="/practica03" style={styles.enlace}>Práctica 3 · InicioScreen</Link>
      <Link href="/practica04" style={styles.enlace}>Práctica 4 · Tres cajas</Link>
      <Link href="/practica05" style={styles.enlace}>Práctica 5 · Modificar flex</Link>
      <Link href="/practica06" style={styles.enlace}>Práctica 6 · Touchables</Link>
      <Link href="/practica07" style={styles.enlace}>Práctica 7 · Estilos personalizados</Link>
      <Link href="/practica08" style={styles.enlace}>Práctica 8 · Círculos dinámicos</Link>
      <Link href="/practica09" style={styles.enlace}>Práctica 9 · Alineación e imágenes</Link>
      <Link href="/practica09.1" style={styles.enlace}>Práctica 9.1 · Imagen aleatoria</Link>
      <Link href="/practica10" style={styles.enlace}>Práctica 10 · Calculadora</Link>
      <Link href="/practica11" style={styles.enlace}>Práctica 11 · CalculadoraHook</Link>
      <Link href="/practica12" style={styles.enlace}>Práctica 12 · Color aleatorio</Link>
      <Link href="/practica13" style={styles.enlace}>Práctica 13 · Introducir el color</Link>
      <Link href="/practica14" style={styles.enlace}>Práctica 14 · Borde activado por switch</Link>
      <Link href="/practica15" style={styles.enlace}>Práctica 15 · Completar formulario</Link>
      <Link href="/practica16" style={styles.enlace}>Práctica 16 · Lista de productos</Link>
      <Link href="/practica17" style={styles.enlace}>Práctica 17 · Tarjetas para calcular el IMC</Link>
      <Link href="/practica18" style={styles.enlace}>Práctica 18 · Diario de emociones</Link>
      <Link href="/practica19" style={styles.enlace}>Práctica 19 · Insertar emoticonos</Link>
      <Link href="/stack/p20" style={styles.enlace}>Práctica 20 · Primer Stack</Link>
      <Link href="/stack/p21" style={styles.enlace}>Práctica 21 · Stack con tres pantallas</Link>
      <Link href="/stack/p22" style={styles.enlace}>Práctica 22 · Personalizar cabecera</Link>
      <Link href="/stack/p23" style={styles.enlace}>Práctica 23 · Lista de tareas</Link>
      <Link href="/drawer/p24/tareas" style={styles.enlace}>Práctica 24 · Drawer con tareas y «About»</Link>
      <Link href="/drawer/p25" style={styles.enlace}>Práctica 25 · Drawer personalizado</Link>
      <Link href="/drawer/p26" style={styles.enlace}>Práctica 26 · Aplicación de mascotas</Link>
      <Link href="/tabs/p27" style={styles.enlace}>Práctica 27 · Tabs y Stack</Link>
      <Link href="/pokemon/p28" style={styles.enlace}>Práctica 28 · Aplicación Pokémon</Link>
      <Link href="/ubicacion/p29" style={styles.enlace}>Práctica 29 · Localización</Link>
      <Link href="/ubicacion/p30" style={styles.enlace}>Práctica 30 · Historial de ubicaciones</Link>
      <Link href="/web/p31" style={styles.enlace}>Práctica 31 · Web y noticias RSS</Link>
      <Link href="/sql/p32" style={styles.enlace}>Práctica 32 · Guardar personas</Link>
      <Link href="/sql/p33" style={styles.enlace}>Práctica 33 · Recuperar personas</Link>
      <Link href="/sql/tienda" style={styles.enlace}>Práctica 34 · Tienda de productos</Link>
      <Link href="/sql/tienda/categorias" style={styles.enlace}>Práctica 35 · Crear categorías</Link>
      <Link href="/sql/tienda" style={styles.enlace}>Práctica 36 · Asignar categorías</Link>
      <Link href="/sql/tienda/lista" style={styles.enlace}>Práctica 37 · Mostrar categorías</Link>
      <Link href="/sql/casas" style={styles.enlace}>Práctica 38 · Propietarios y casas</Link>
      <Link href="/sql/casas/asociar" style={styles.enlace}>Práctica 39 · Eliminar asociaciones</Link>
      <Link href="/sql/casas/transaccion" style={styles.enlace}>Práctica 40 · Guardado transaccional</Link>
    </ScrollView>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  contenedor: {
    padding: 20,
    gap: 12,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  enlace: {
    backgroundColor: '#e3f2fd',
    color: '#0d47a1',
    padding: 14,
    borderRadius: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});

// Pantalla o navegación de la sección p31: organiza el contenido que se muestra al usuario.
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
const RSS = 'https://feeds.bbci.co.uk/news/world/rss.xml';
// Componente o función WebNoticias: es el punto principal de esta parte del código.
export default function WebNoticias() {
  // Estado de noticias: guarda un dato que puede cambiar; setNoticias permite actualizarlo.
  const [noticias, setNoticias] = useState<{ titulo: string; enlace: string }[]>([]);
  // Estado de error: guarda un dato que puede cambiar; setError permite actualizarlo.
  const [error, setError] = useState('');
  // Estado de pagina: guarda un dato que puede cambiar; setPagina permite actualizarlo.
  const [pagina, setPagina] = useState('https://www.bbc.com/news');
  // Estado de cargando: guarda un dato que puede cambiar; setCargando permite actualizarlo.
  const [cargando, setCargando] = useState(true);
  // Este efecto ejecuta una tarea al mostrarse el componente o cuando cambian sus dependencias.
  useEffect(() => {
    fetch(RSS).then(r => { if (!r.ok) throw new Error('RSS no disponible'); return r.text(); }).then(xml => {
      // Datos iniciales que utiliza esta pantalla.
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(m => {
        const titulo = m[1].match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>|<title>([\s\S]*?)<\/title>/);
        const enlace = m[1].match(/<link>([\s\S]*?)<\/link>/);
        return { titulo: (titulo?.[1] || titulo?.[2] || '').replace(/&amp;/g, '&'), enlace: enlace?.[1]?.trim() || '' };
      }).filter(n => n.titulo && n.enlace);
      setNoticias(items);
      if (!items.length) setError('La fuente RSS no contiene noticias');
    }).catch(() => setError('No se pudo cargar el RSS. Comprueba la conexión.')).finally(() => setCargando(false));
  }, []);
  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={{ flex: 1 }}>
    <View style={{ flex: 1 }}><Text style={{ padding: 10, fontWeight: 'bold' }}>Noticias RSS</Text>
      {cargando ? <ActivityIndicator /> : <FlatList data={noticias} keyExtractor={item => item.enlace} ListEmptyComponent={<Text style={{ padding: 12 }}>{error}</Text>} renderItem={({ item }) => <Button title={item.titulo} onPress={() => setPagina(item.enlace)} />} />}
    </View>
    <View style={{ flex: 1 }}><Text style={{ padding: 8 }}>Página web / noticia</Text><WebView source={{ uri: pagina }} style={{ flex: 1 }} /></View>
  </View>;
}

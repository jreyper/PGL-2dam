import { Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 8 }}>
      <Text>Nombre: Javier</Text>
      <Text>Curso: 2º DAM</Text>
      <Text>Módulo: PGL</Text>
    </View>
  );
}

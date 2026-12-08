// Componente reutilizable: hint-row. Se puede usar desde distintas pantallas para no repetir código.
import type { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

import { Spacing } from '@/constants/theme';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type HintRowProps = {
  title?: string;
  hint?: ReactNode;
};

// Componente o función HintRow: es el punto principal de esta parte del código.
export function HintRow({ title = 'Try editing', hint = 'app/index.tsx' }: HintRowProps) {
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <View style={styles.stepRow}>
      <ThemedText type="small">{title}</ThemedText>
      <ThemedView type="backgroundSelected" style={styles.codeSnippet}>
        <ThemedText themeColor="textSecondary">{hint}</ThemedText>
      </ThemedView>
    </View>
  );
}

// Estilos de la pantalla: agrupa las propiedades visuales para poder reutilizarlas.
const styles = StyleSheet.create({
  stepRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  codeSnippet: {
    borderRadius: Spacing.two,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
  },
});

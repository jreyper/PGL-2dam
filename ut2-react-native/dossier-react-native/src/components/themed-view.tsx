// Componente reutilizable: themed-view. Se puede usar desde distintas pantallas para no repetir código.
import { View, type ViewProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: ThemeColor;
};

// Componente o función ThemedView: es el punto principal de esta parte del código.
export function ThemedView({ style, lightColor, darkColor, type, ...otherProps }: ThemedViewProps) {
  const theme = useTheme();

  // A partir de aquí se construye la parte visual que verá el usuario.
  return <View style={[{ backgroundColor: theme[type ?? 'background'] }, style]} {...otherProps} />;
}

// Hook personalizado: use-color-scheme.web. Guarda y comparte lógica que pueden reutilizar las pantallas.
import { useEffect, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
// Componente o función useColorScheme: es el punto principal de esta parte del código.
export function useColorScheme() {
  // Estado de hasHydrated: guarda un dato que puede cambiar; setHasHydrated permite actualizarlo.
  const [hasHydrated, setHasHydrated] = useState(false);

  // Este efecto ejecuta una tarea al mostrarse el componente o cuando cambian sus dependencias.
  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = useRNColorScheme();

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}

// Pantalla o navegación de la sección TareasContext: organiza el contenido que se muestra al usuario.
import React, { createContext, useContext, useState } from 'react';

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
export type Tarea = { id: number; texto: string; completada: boolean };

// Tipo de TypeScript: define qué datos y propiedades debe tener este objeto.
type TareasContexto = {
  tareas: Tarea[];
  setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
};

// Crea el contexto que permitirá compartir estos datos entre componentes.
const TareasContext = createContext<TareasContexto | null>(null);

// Componente o función TareasProvider: es el punto principal de esta parte del código.
export function TareasProvider({ children }: { children: React.ReactNode }) {
  // Estado de tareas: guarda un dato que puede cambiar; setTareas permite actualizarlo.
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Ejemplo de tarea', completada: false },
  ]);
  // A partir de aquí se construye la parte visual que verá el usuario.
  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      {children}
    </TareasContext.Provider>
  );
}

// Componente o función useTareas: es el punto principal de esta parte del código.
export function useTareas() {
  const valor = useContext(TareasContext);
  if (!valor) throw new Error('Falta el proveedor de tareas');
  return valor;
}

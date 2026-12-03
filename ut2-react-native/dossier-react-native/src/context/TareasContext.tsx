import { createContext, useContext, useState } from 'react';

export type Tarea = { id: number; texto: string; completada: boolean };
type TareasContexto = {
  tareas: Tarea[];
  setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
};

const TareasContext = createContext<TareasContexto | null>(null);

export function TareasProvider({ children }: { children: React.ReactNode }) {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Ejemplo tarea', completada: false },
  ]);
  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      {children}
    </TareasContext.Provider>
  );
}

export function useTareas() {
  const ctx = useContext(TareasContext);
  if (!ctx) throw new Error('Falta TareasProvider');
  return ctx;
}

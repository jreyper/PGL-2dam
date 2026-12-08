// Hook personalizado: useCalculadora. Guarda y comparte lógica que pueden reutilizar las pantallas.
import { useState } from 'react';

// Componente o función useCalculadora: es el punto principal de esta parte del código.
export function useCalculadora() {
  // Estado de pantalla: guarda un dato que puede cambiar; setPantalla permite actualizarlo.
  const [pantalla, setPantalla] = useState('0');
  // Estado de numeroAnterior: guarda un dato que puede cambiar; setNumeroAnterior permite actualizarlo.
  const [numeroAnterior, setNumeroAnterior] = useState<number | null>(null);
  // Estado de operacion: guarda un dato que puede cambiar; setOperacion permite actualizarlo.
  const [operacion, setOperacion] = useState<string | null>(null);
  // Estado de reiniciarPantalla: guarda un dato que puede cambiar; setReiniciarPantalla permite actualizarlo.
  const [reiniciarPantalla, setReiniciarPantalla] = useState(false);

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const pulsarNumero = (digito: string) => {
    if (pantalla === '0' || reiniciarPantalla) {
      setPantalla(digito);
      setReiniciarPantalla(false);
    } else {
      setPantalla(pantalla + digito);
    }
  };

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const pulsarOperacion = (op: string) => {
    setNumeroAnterior(parseFloat(pantalla));
    setOperacion(op);
    setReiniciarPantalla(true);
  };

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const calcularResultado = () => {
    // Comprueba esta condición y muestra una respuesta antes de continuar.
    if (numeroAnterior === null || operacion === null) return;
    const actual = parseFloat(pantalla);
    let resultado = 0;

    switch (operacion) {
      case '+': resultado = numeroAnterior + actual; break;
      case '-': resultado = numeroAnterior - actual; break;
      case '*': resultado = numeroAnterior * actual; break;
      case '/': resultado = actual !== 0 ? numeroAnterior / actual : 0; break;
    }

    setPantalla(String(resultado));
    setNumeroAnterior(null);
    setOperacion(null);
    setReiniciarPantalla(true);
  };

  // Función auxiliar: reúne esta acción para poder ejecutarla cuando haga falta.
  const limpiar = () => {
    setPantalla('0');
    setNumeroAnterior(null);
    setOperacion(null);
    setReiniciarPantalla(false);
  };

  return {
    pantalla,
    pulsarNumero,
    pulsarOperacion,
    calcularResultado,
    limpiar,
  };
}

export type ResultadoEjecucion = {
  salida: string;
  error: string | null;
};

type Variables = Map<string, string>;

type FuncionSimulada = {
  parametros: string[];
  retorno: string;
};

type Token = {
  tipo: 'numero' | 'identificador' | 'operador';
  valor: string;
};

const RETARDO_SIMULADO_MS = 450;
const MAX_PROFUNDIDAD = 8;
const MAX_ITERACIONES = 1000;
const OPERADORES_DOBLES = ['<=', '>=', '==', '!='];
const OPERADORES_COMPARACION = new Set(['<', '>', '<=', '>=', '==', '!=']);

function esperar(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function esLiteralTexto(valor: string): boolean {
  return valor.length >= 2 && valor.startsWith('"') && valor.endsWith('"');
}

function esLiteralCaracter(valor: string): boolean {
  return valor.length >= 3 && valor.startsWith("'") && valor.endsWith("'");
}

function textoDeLiteral(literal: string): string {
  return literal
    .slice(1, -1)
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
}

function formatearNumero(valor: number): string {
  if (!Number.isFinite(valor)) {
    return String(valor);
  }
  return Number.isInteger(valor)
    ? String(valor)
    : String(Number(valor.toFixed(4)));
}

function tokenizar(expresion: string): Token[] | null {
  const tokens: Token[] = [];
  let indice = 0;

  while (indice < expresion.length) {
    const caracter = expresion[indice];

    if (/\s/.test(caracter)) {
      indice += 1;
      continue;
    }

    if (/\d/.test(caracter)) {
      const numero = /^\d+(?:\.\d+)?/.exec(expresion.slice(indice));
      if (!numero) {
        return null;
      }
      tokens.push({ tipo: 'numero', valor: numero[0] });
      indice += numero[0].length;
      continue;
    }

    if (/[A-Za-z_]/.test(caracter)) {
      const identificador = /^[A-Za-z_]\w*/.exec(expresion.slice(indice));
      if (!identificador) {
        return null;
      }
      tokens.push({ tipo: 'identificador', valor: identificador[0] });
      indice += identificador[0].length;
      continue;
    }

    const doble = expresion.slice(indice, indice + 2);
    if (OPERADORES_DOBLES.includes(doble)) {
      tokens.push({ tipo: 'operador', valor: doble });
      indice += 2;
      continue;
    }

    if ('+-*/%<>(),'.includes(caracter)) {
      tokens.push({ tipo: 'operador', valor: caracter });
      indice += 1;
      continue;
    }

    return null;
  }

  return tokens;
}

function valorNumerico(
  nombre: string,
  variables: Variables,
  funciones: Map<string, FuncionSimulada>,
  profundidad: number,
): number | null {
  const bruto = variables.get(nombre);
  if (bruto === undefined) {
    return null;
  }

  const texto = bruto.trim();
  if (texto === 'true') {
    return 1;
  }
  if (texto === 'false') {
    return 0;
  }
  if (esLiteralCaracter(texto)) {
    const caracter = textoDeLiteral(texto);
    return caracter.length > 0 ? caracter.charCodeAt(0) : null;
  }
  if (esLiteralTexto(texto)) {
    return null;
  }

  const numero = Number(texto);
  if (texto !== '' && Number.isFinite(numero)) {
    return numero;
  }

  return evaluarExpresion(texto, variables, funciones, profundidad + 1);
}

function evaluarExpresion(
  expresion: string,
  variables: Variables,
  funciones: Map<string, FuncionSimulada>,
  profundidad = 0,
): number | null {
  if (profundidad > MAX_PROFUNDIDAD) {
    return null;
  }

  const tokens = tokenizar(expresion);
  if (!tokens || tokens.length === 0) {
    return null;
  }

  let posicion = 0;

  const tokenActual = (): Token | undefined => tokens[posicion];
  const esOperador = (valor: string): boolean => {
    const token = tokenActual();
    return token?.tipo === 'operador' && token.valor === valor;
  };
  const consumirOperador = (valor: string): boolean => {
    if (!esOperador(valor)) {
      return false;
    }
    posicion += 1;
    return true;
  };

  const primario = (): number => {
    const token = tokenActual();
    if (!token) {
      throw new Error('Expresión incompleta');
    }

    if (token.tipo === 'numero') {
      posicion += 1;
      return Number(token.valor);
    }

    if (token.tipo === 'identificador') {
      posicion += 1;

      if (consumirOperador('(')) {
        const argumentos: number[] = [];
        if (!esOperador(')')) {
          argumentos.push(comparacion());
          while (consumirOperador(',')) {
            argumentos.push(comparacion());
          }
        }
        if (!consumirOperador(')')) {
          throw new Error('Paréntesis sin cerrar');
        }

        const funcion = funciones.get(token.valor);
        if (!funcion || funcion.parametros.length !== argumentos.length) {
          throw new Error('Función no disponible');
        }

        const locales = new Map(variables);
        funcion.parametros.forEach((parametro, indice) => {
          locales.set(parametro, String(argumentos[indice]));
        });

        const resultado = evaluarExpresion(
          funcion.retorno,
          locales,
          funciones,
          profundidad + 1,
        );
        if (resultado === null) {
          throw new Error('No se pudo evaluar la función');
        }
        return resultado;
      }

      const valor = valorNumerico(
        token.valor,
        variables,
        funciones,
        profundidad,
      );
      if (valor === null) {
        throw new Error('Variable no disponible');
      }
      return valor;
    }

    if (token.tipo === 'operador' && token.valor === '(') {
      posicion += 1;
      const valor = comparacion();
      if (!consumirOperador(')')) {
        throw new Error('Paréntesis sin cerrar');
      }
      return valor;
    }

    throw new Error('Token inesperado');
  };

  const unario = (): number => {
    if (consumirOperador('-')) {
      return -unario();
    }
    if (consumirOperador('+')) {
      return unario();
    }
    return primario();
  };

  const producto = (): number => {
    let valor = unario();
    for (;;) {
      if (consumirOperador('*')) {
        valor *= unario();
      } else if (consumirOperador('/')) {
        const divisor = unario();
        if (divisor === 0) {
          throw new Error('División entre cero');
        }
        valor /= divisor;
      } else if (consumirOperador('%')) {
        const divisor = unario();
        if (divisor === 0) {
          throw new Error('Módulo entre cero');
        }
        valor %= divisor;
      } else {
        return valor;
      }
    }
  };

  const suma = (): number => {
    let valor = producto();
    for (;;) {
      if (consumirOperador('+')) {
        valor += producto();
      } else if (consumirOperador('-')) {
        valor -= producto();
      } else {
        return valor;
      }
    }
  };

  const comparacion = (): number => {
    let valor = suma();
    for (;;) {
      const token = tokenActual();
      if (
        token?.tipo !== 'operador' ||
        !OPERADORES_COMPARACION.has(token.valor)
      ) {
        return valor;
      }

      posicion += 1;
      const derecho = suma();
      switch (token.valor) {
        case '<':
          valor = valor < derecho ? 1 : 0;
          break;
        case '>':
          valor = valor > derecho ? 1 : 0;
          break;
        case '<=':
          valor = valor <= derecho ? 1 : 0;
          break;
        case '>=':
          valor = valor >= derecho ? 1 : 0;
          break;
        case '==':
          valor = valor === derecho ? 1 : 0;
          break;
        case '!=':
          valor = valor !== derecho ? 1 : 0;
          break;
        default:
          return valor;
      }
    }
  };

  try {
    const resultado = comparacion();
    return posicion === tokens.length ? resultado : null;
  } catch {
    return null;
  }
}

function formatearValor(
  bruto: string,
  variables: Variables,
  funciones: Map<string, FuncionSimulada>,
): string {
  const texto = bruto.trim();

  if (esLiteralTexto(texto) || esLiteralCaracter(texto)) {
    return textoDeLiteral(texto);
  }
  if (texto === 'true') {
    return '1';
  }
  if (texto === 'false') {
    return '0';
  }

  const numero = Number(texto);
  if (texto !== '' && Number.isFinite(numero)) {
    return formatearNumero(numero);
  }

  const evaluado = evaluarExpresion(texto, variables, funciones);
  return evaluado === null ? texto : formatearNumero(evaluado);
}

function formatearParte(
  parte: string,
  variables: Variables,
  funciones: Map<string, FuncionSimulada>,
): string {
  if (
    parte === 'std::endl' ||
    parte === 'endl' ||
    parte === '"\\n"' ||
    parte === "'\\n'"
  ) {
    return '\n';
  }

  if (esLiteralTexto(parte) || esLiteralCaracter(parte)) {
    return textoDeLiteral(parte);
  }

  const variable = variables.get(parte);
  if (variable !== undefined) {
    return formatearValor(variable, variables, funciones);
  }

  const evaluado = evaluarExpresion(parte, variables, funciones);
  return evaluado === null ? parte : formatearNumero(evaluado);
}

function extraerVariables(codigo: string): Variables {
  const variables: Variables = new Map();
  const regex =
    /(?:const\s+)?(?:int|double|float|char|bool|std::string|auto)\s+([A-Za-z_]\w*)\s*=\s*([^;]+);/g;
  let coincidencia: RegExpExecArray | null = regex.exec(codigo);

  while (coincidencia !== null) {
    variables.set(coincidencia[1], coincidencia[2].trim());
    coincidencia = regex.exec(codigo);
  }

  return variables;
}

function extraerFunciones(codigo: string): Map<string, FuncionSimulada> {
  const funciones = new Map<string, FuncionSimulada>();
  const regex =
    /(?:int|double|float|bool|char|std::string|auto)\s+([A-Za-z_]\w*)\s*\(([^()]*)\)\s*\{([\s\S]*?)\}/g;
  let coincidencia: RegExpExecArray | null = regex.exec(codigo);

  while (coincidencia !== null) {
    const retorno = /return\s+([^;]+);/.exec(coincidencia[3]);

    if (retorno) {
      const parametros = coincidencia[2]
        .split(',')
        .map((parametro) => parametro.trim())
        .filter(Boolean)
        .map((parametro) => {
          const partes = parametro.split(/\s+/);
          return partes[partes.length - 1] ?? parametro;
        });

      funciones.set(coincidencia[1], {
        parametros,
        retorno: retorno[1].trim(),
      });
    }

    coincidencia = regex.exec(codigo);
  }

  return funciones;
}

/**
 * Expande solo ciclos `for (int i = a; i <= b; ++i)` con cuerpo simple.
 * Mantiene la simulación dentro de un subconjunto seguro y predecible.
 */
function expandirCiclos(codigo: string): string {
  const regex =
    /for\s*\(\s*int\s+([A-Za-z_]\w*)\s*=\s*(-?\d+)\s*;\s*\1\s*<=\s*(-?\d+)\s*;\s*\+\+\s*\1\s*\)\s*\{([^{}]*)\}/g;

  return codigo.replace(
    regex,
    (
      _coincidencia: string,
      nombre: string,
      inicio: string,
      fin: string,
      cuerpo: string,
    ): string => {
      const desde = Number(inicio);
      const hasta = Number(fin);
      const repeticiones = Math.max(
        0,
        Math.min(hasta - desde + 1, MAX_ITERACIONES),
      );
      const patron = new RegExp(`\\b${nombre}\\b`, 'g');
      let bloque = '';

      for (let indice = 0; indice < repeticiones; indice += 1) {
        bloque += `${cuerpo.replace(patron, String(desde + indice))}\n`;
      }

      return bloque;
    },
  );
}

/**
 * Elige la rama de condicionales simples con condiciones evaluables.
 * Si la condición no se puede resolver, conserva el bloque original.
 */
function resolverCondicionales(codigo: string): string {
  const variables = extraerVariables(codigo);
  const funciones = extraerFunciones(codigo);

  const conAlternativa =
    /if\s*\(([^()]*)\)\s*\{([^{}]*)\}\s*else\s*\{([^{}]*)\}/g;

  let resultado = codigo.replace(
    conAlternativa,
    (
      coincidencia: string,
      condicion: string,
      siVerdadero: string,
      siFalso: string,
    ): string => {
      const valor = evaluarExpresion(condicion, variables, funciones);
      if (valor === null) {
        return coincidencia;
      }
      return valor !== 0 ? siVerdadero : siFalso;
    },
  );

  const sinAlternativa = /if\s*\(([^()]*)\)\s*\{([^{}]*)\}/g;

  resultado = resultado.replace(
    sinAlternativa,
    (coincidencia: string, condicion: string, siVerdadero: string): string => {
      const valor = evaluarExpresion(condicion, variables, funciones);
      if (valor === null) {
        return coincidencia;
      }
      return valor !== 0 ? siVerdadero : '';
    },
  );

  return resultado;
}

function extraerSalidas(codigo: string): string[] {
  const variables = extraerVariables(codigo);
  const funciones = extraerFunciones(codigo);
  const salidas: string[] = [];
  const regex = /std::cout\s*<<([^;]+);/g;
  let coincidencia: RegExpExecArray | null = regex.exec(codigo);

  while (coincidencia !== null) {
    const partes = coincidencia[1].split('<<').map((parte) => parte.trim());
    const linea = partes
      .map((parte) => formatearParte(parte, variables, funciones))
      .join('');

    if (linea.length > 0) {
      salidas.push(linea);
    }

    coincidencia = regex.exec(codigo);
  }

  return salidas;
}

/**
 * Ejecución local simulada.
 *
 * El MVP no compila C++: este servicio reproduce salidas de `std::cout`,
 * resuelve variables con literales, evalúa expresiones aritméticas y
 * comparaciones, llama funciones simples y expande ciclos `for` sencillos.
 * Mantiene una interfaz asíncrona para sustituirlo después por una API de
 * compilación sin tocar los componentes.
 */
export async function ejecutarCodigoCpp(
  codigo: string,
): Promise<ResultadoEjecucion> {
  const limpio = codigo.trim();

  if (!limpio) {
    return {
      salida: '',
      error: 'El editor está vacío. Escribe código C++ antes de ejecutar.',
    };
  }

  if (!limpio.includes('main(')) {
    return {
      salida: '',
      error:
        'No se encontró int main(). Agrega la función principal para ejecutar.',
    };
  }

  await esperar(RETARDO_SIMULADO_MS);

  const preparado = resolverCondicionales(expandirCiclos(limpio));
  const salidas = extraerSalidas(preparado);

  if (salidas.length === 0) {
    return {
      salida: 'Programa finalizado sin salida en std::cout.',
      error: null,
    };
  }

  return { salida: salidas.join(''), error: null };
}

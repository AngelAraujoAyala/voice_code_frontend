import type { Leccion } from '../types/leccion';

function normalizarTexto(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function buscarLeccion(
  texto: string,
  lecciones: Leccion[],
): Leccion | null {
  const consulta = normalizarTexto(texto);
  if (!consulta) {
    return null;
  }

  for (const leccion of lecciones) {
    const tituloNormalizado = normalizarTexto(leccion.titulo);
    if (consulta.includes(tituloNormalizado)) {
      return leccion;
    }

    const coincidePalabra = leccion.palabrasClave.some((palabra) =>
      consulta.includes(normalizarTexto(palabra)),
    );
    if (coincidePalabra) {
      return leccion;
    }
  }

  return null;
}

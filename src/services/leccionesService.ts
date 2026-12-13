import { lecciones } from '../data/lecciones';
import type { Leccion } from '../types/leccion';

export async function obtenerLecciones(): Promise<Leccion[]> {
  return Promise.resolve(lecciones);
}

export async function obtenerLeccionPorId(id: string): Promise<Leccion | null> {
  const encontrada = lecciones.find((leccion) => leccion.id === id);
  return Promise.resolve(encontrada ?? null);
}

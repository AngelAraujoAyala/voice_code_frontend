import { lecciones, NIVELES } from '../data/lecciones';
import type { Leccion, Nivel, NivelId } from '../types/leccion';

export async function obtenerNivelesDisponibles(): Promise<Nivel[]> {
  return Promise.resolve(NIVELES.filter((nivel) => nivel.habilitado));
}

export async function obtenerLecciones(nivel?: NivelId): Promise<Leccion[]> {
  const filtradas = nivel
    ? lecciones.filter((leccion) => leccion.nivel === nivel)
    : lecciones;
  return Promise.resolve(filtradas);
}

export async function obtenerLeccionPorId(id: string): Promise<Leccion | null> {
  const encontrada = lecciones.find((leccion) => leccion.id === id);
  return Promise.resolve(encontrada ?? null);
}

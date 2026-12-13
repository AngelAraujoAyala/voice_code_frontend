import type { RegistroProgreso } from '../types/leccion';

const CLAVE_PROGRESO = 'voiceCode:v1:progreso';

function esRegistroValido(valor: unknown): valor is RegistroProgreso {
  if (typeof valor !== 'object' || valor === null) {
    return false;
  }
  const registro = valor as Record<string, unknown>;
  return (
    typeof registro.id === 'string' &&
    typeof registro.leccionId === 'string' &&
    typeof registro.fecha === 'string'
  );
}

export async function obtenerProgreso(): Promise<RegistroProgreso[]> {
  try {
    const raw = window.localStorage.getItem(CLAVE_PROGRESO);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(esRegistroValido);
  } catch {
    return [];
  }
}

export async function guardarProgreso(
  leccionId: string,
): Promise<RegistroProgreso | null> {
  const nuevoRegistro: RegistroProgreso = {
    id: crypto.randomUUID(),
    leccionId,
    fecha: new Date().toISOString(),
  };

  try {
    const actual = await obtenerProgreso();
    const actualizado = [...actual, nuevoRegistro];
    window.localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(actualizado));
    return nuevoRegistro;
  } catch {
    return null;
  }
}

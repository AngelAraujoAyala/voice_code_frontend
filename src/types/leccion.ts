export type NivelId = 'novato' | 'principiante' | 'intermedio' | 'avanzado';

export type Nivel = {
  id: NivelId;
  etiqueta: string;
  habilitado: boolean;
};

export type Leccion = {
  id: string;
  nivel: NivelId;
  titulo: string;
  palabrasClave: string[];
  voz: string;
  codigo: string;
};

export type RegistroProgreso = {
  id: string;
  leccionId: string;
  fecha: string;
};

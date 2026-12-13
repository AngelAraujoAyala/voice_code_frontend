export type Leccion = {
  id: string;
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

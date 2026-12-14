import type { Leccion, Nivel, NivelId } from '../types/leccion';

type ListaTemasProps = {
  lecciones: Leccion[];
  leccionActivaId: string | null;
  niveles: Nivel[];
  nivelActivo: NivelId;
  onCambiarNivel: (nivel: NivelId) => void;
  onSeleccionar: (leccion: Leccion) => void;
};

export function ListaTemas({
  lecciones,
  leccionActivaId,
  niveles,
  nivelActivo,
  onCambiarNivel,
  onSeleccionar,
}: ListaTemasProps) {
  return (
    <nav aria-label="Temas disponibles" className="min-w-0">
      <div className="flex items-center justify-between gap-2 border-b border-line pb-2">
        <div className="flex items-baseline gap-2">
          <h3 className="font-mono text-[10px] text-faint">Temas</h3>
          <span className="tabular-nums font-mono text-[10px] text-faint">
            {lecciones.length}
          </span>
        </div>

        <div className="flex items-center">
          <label htmlFor="selector-nivel" className="sr-only">
            Nivel de dificultad
          </label>
          <select
            id="selector-nivel"
            value={nivelActivo}
            onChange={(e) => onCambiarNivel(e.target.value as NivelId)}
            className="min-h-7 rounded-sm border border-line-strong bg-surface px-2 py-0.5 font-mono text-[11px] text-ink transition-colors hover:border-signal"
          >
            {niveles.map((nivel) => (
              <option key={nivel.id} value={nivel.id} className="bg-surface text-ink">
                {nivel.etiqueta}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ul className="-mx-4 mt-2 flex gap-1.5 overflow-x-auto px-4 pb-1 lg:mx-0 lg:mt-1 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
        {lecciones.map((leccion) => {
          const activa = leccionActivaId === leccion.id;
          return (
            <li key={leccion.id} className="shrink-0 lg:shrink">
              <button
                type="button"
                onClick={() => onSeleccionar(leccion)}
                aria-current={activa ? 'true' : undefined}
                className={`w-auto min-h-11 border px-2.5 py-2 text-left text-[13px] whitespace-nowrap transition-colors lg:-ml-px lg:min-h-0 lg:w-full lg:whitespace-normal lg:border-0 lg:border-l-2 lg:px-3 lg:py-1.5 ${
                  activa
                    ? 'border-signal text-signal lg:border-signal lg:bg-signal/5'
                    : 'border-line-strong text-muted hover:border-muted hover:text-ink lg:border-transparent lg:hover:border-line-strong'
                }`}
              >
                {leccion.titulo}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

import { useState } from 'react';
import { OrbeVoz, type EstadoOrbe } from './OrbeVoz';

type ControlVozProps = {
  soportaReconocimiento: boolean;
  escuchando: boolean;
  hablando: boolean;
  error: string | null;
  onIniciarEscucha: () => void;
  onDetenerEscucha: () => void;
  onDetenerLectura: () => void;
  onBuscarTexto: (texto: string) => void;
};

const MENSAJE_ESTADO: Record<EstadoOrbe, string> = {
  inactivo: 'Micrófono listo.',
  escuchando: 'Micrófono activo, te escucho.',
  hablando: 'Leyendo la lección en voz alta.',
};

const AYUDA_ESTADO: Record<EstadoOrbe, string> = {
  inactivo: 'Di, por ejemplo: «explícame los ciclos» o «qué es una variable».',
  escuchando:
    'Habla ahora. Toca el micrófono para detener la escucha.',
  hablando: 'Puedes detener la lectura o preguntar otra cosa.',
};

function IconoMicrofono({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </svg>
  );
}

export function ControlVoz({
  soportaReconocimiento,
  escuchando,
  hablando,
  error,
  onIniciarEscucha,
  onDetenerEscucha,
  onDetenerLectura,
  onBuscarTexto,
}: ControlVozProps) {
  const [consulta, setConsulta] = useState('');

  const manejarEnvio = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consulta.trim()) {
      return;
    }
    onBuscarTexto(consulta);
  };

  const estado: EstadoOrbe = escuchando
    ? 'escuchando'
    : hablando
      ? 'hablando'
      : 'inactivo';
  const activo = estado !== 'inactivo';

  return (
    <section
      aria-label="Asistente de voz y búsqueda"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col items-center gap-2 pt-3">
        <div className="flex w-40 flex-col items-end gap-2">
          <button
            type="button"
            onClick={escuchando ? onDetenerEscucha : onIniciarEscucha}
            aria-label="Micrófono del asistente"
            aria-pressed={escuchando}
            aria-describedby="estado-voz"
            className="group relative flex size-40 cursor-pointer items-center justify-center rounded-full"
          >
            <OrbeVoz estado={estado} />

            <span
              aria-hidden="true"
              className={`absolute -right-1 -bottom-1 flex size-11 items-center justify-center rounded-full border bg-surface transition-colors duration-200 ${
                activo
                  ? 'border-voz/60 text-voz shadow-[0_0_14px_rgba(78,163,255,0.35)]'
                  : 'border-line-strong text-muted group-hover:border-voz group-hover:text-voz'
              }`}
            >
              <IconoMicrofono className="size-5" />
            </span>
          </button>

          {escuchando && (
            <p
              aria-hidden="true"
              className="globo entrada w-max rounded-sm border border-line-strong bg-raised px-3 py-2 font-mono text-[10px] leading-4 text-ink"
            >
              Toca el micrófono para detener
            </p>
          )}
        </div>

        <p className="flex items-center gap-2 font-mono text-[11px] text-faint">
          <span
            aria-hidden="true"
            className={`size-1.5 ${activo ? 'bg-voz' : 'bg-faint'}`}
          />
          estado: {estado}
        </p>
      </div>

      <div>
        <p
          id="estado-voz"
          role="status"
          className="text-[13px] leading-6 text-muted"
        >
          {MENSAJE_ESTADO[estado]} {AYUDA_ESTADO[estado]}
        </p>

        {hablando && (
          <button
            type="button"
            onClick={onDetenerLectura}
            className="mt-3 inline-flex min-h-10 items-center border border-line-strong px-3 font-mono text-xs text-ink transition-colors hover:border-signal hover:text-signal"
          >
            Detener lectura
          </button>
        )}

        {!soportaReconocimiento && (
          <p className="mt-3 border-l-2 border-signal pl-3 text-[13px] leading-6 text-muted">
            Tu navegador no soporta reconocimiento de voz. Puedes escribir tu
            duda o elegir un tema de la lista.
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mt-3 border-l-2 border-signal pl-3 text-[13px] leading-6 text-ink"
          >
            {error}
          </p>
        )}

        <form
          role="search"
          aria-label="Buscar tema por texto"
          onSubmit={manejarEnvio}
          className="mt-4"
        >
          <label
            htmlFor="busqueda-texto"
            className="block font-mono text-[10px] text-faint"
          >
            Escribe tu duda
          </label>
          <div className="mt-1.5 flex items-center gap-2 border-b border-line-strong pb-1.5 transition-colors focus-within:border-signal">
            <span aria-hidden="true" className="font-mono text-sm text-signal">
              ›
            </span>
            <input
              id="busqueda-texto"
              type="text"
              name="consulta"
              autoComplete="off"
              enterKeyHint="search"
              value={consulta}
              onChange={(e) => setConsulta(e.target.value)}
              placeholder="variables, ciclos…"
              className="min-h-9 min-w-0 flex-1 bg-transparent text-[13px] text-ink placeholder:text-faint"
            />
            <button
              type="submit"
              className="min-h-9 border border-line-strong px-2.5 font-mono text-[11px] text-ink transition-colors hover:border-signal hover:text-signal"
            >
              Buscar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

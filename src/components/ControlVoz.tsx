import { useState } from 'react';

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

type EstadoVoz = 'inactivo' | 'escuchando' | 'hablando';

const ESTILO_BOTON: Record<EstadoVoz, string> = {
  inactivo:
    'border-line-strong bg-surface text-ink hover:border-signal hover:text-signal',
  escuchando: 'border-signal bg-signal text-night hover:bg-signal/90',
  hablando: 'border-signal/50 bg-surface text-signal',
};

const ALTURAS_ONDA = ['h-3', 'h-5', 'h-7', 'h-6', 'h-4'];

const MENSAJE_ESTADO: Record<EstadoVoz, string> = {
  inactivo: 'Micrófono listo.',
  escuchando: 'Micrófono activo, te escucho.',
  hablando: 'Leyendo la lección en voz alta.',
};

const AYUDA_ESTADO: Record<EstadoVoz, string> = {
  inactivo: 'Di, por ejemplo: «explícame los ciclos» o «qué es una variable».',
  escuchando: 'Habla ahora. Toca el micrófono para detener la escucha.',
  hablando: 'Puedes detener la lectura o hablar para preguntar otra cosa.',
};

function IconoMicrofono() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7 text-signal"
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </svg>
  );
}

function Onda({ activa, hablando }: { activa: boolean; hablando: boolean }) {
  return (
    <div
      className={`onda flex h-7 items-center gap-1 ${activa ? 'onda-activa' : ''} ${hablando ? 'onda-habla' : ''}`}
      aria-hidden="true"
    >
      {ALTURAS_ONDA.map((altura, indice) => (
        <span
          key={indice}
          className={`w-1 rounded-full bg-current ${altura}`}
          style={{ animationDelay: `${indice * 90}ms` }}
        />
      ))}
    </div>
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

  const estado: EstadoVoz = escuchando
    ? 'escuchando'
    : hablando
      ? 'hablando'
      : 'inactivo';

  return (
    <section
      aria-label="Asistente de voz y búsqueda"
      className="border-b border-line pb-10 sm:pb-12"
    >
      <div className="flex flex-col items-center gap-7 sm:flex-row sm:items-start sm:gap-9">
        <div className="flex flex-col items-center gap-3 sm:shrink-0">
          <div className="relative">
            {estado !== 'inactivo' && (
              <>
                <span
                  aria-hidden="true"
                  className="halo-activo absolute inset-0 rounded-full border border-signal"
                />
                <span
                  aria-hidden="true"
                  className="halo-activo absolute inset-0 rounded-full border border-signal"
                  style={{ animationDelay: '-950ms' }}
                />
              </>
            )}

            <button
              type="button"
              onClick={escuchando ? onDetenerEscucha : onIniciarEscucha}
              aria-pressed={escuchando}
              aria-describedby="estado-voz"
              className={`relative flex size-28 flex-col items-center justify-center gap-1.5 rounded-full border transition-colors duration-200 sm:size-32 ${ESTILO_BOTON[estado]}`}
            >
              {estado === 'inactivo' ? (
                <IconoMicrofono />
              ) : (
                <Onda activa hablando={hablando} />
              )}
              <span className="font-mono text-[11px]">
                {escuchando ? 'Detener' : 'Hablar'}
              </span>
            </button>
          </div>

          <p className="flex items-center gap-2 font-mono text-[11px] text-faint">
            <span
              aria-hidden="true"
              className={`size-1.5 ${estado === 'inactivo' ? 'bg-faint' : 'bg-signal'}`}
            />
            estado: {estado}
          </p>
        </div>

        <div className="w-full min-w-0 flex-1">
          <h2 className="text-balance font-serif text-3xl leading-tight sm:text-4xl">
            Pregunta en voz alta
          </h2>

          <p
            id="estado-voz"
            role="status"
            className="mt-3 max-w-[52ch] text-sm leading-6 text-muted"
          >
            {MENSAJE_ESTADO[estado]} {AYUDA_ESTADO[estado]}
          </p>

          {hablando && (
            <button
              type="button"
              onClick={onDetenerLectura}
              className="mt-3 inline-flex min-h-11 items-center border border-line-strong px-3 font-mono text-xs text-ink transition-colors hover:border-signal hover:text-signal"
            >
              Detener lectura
            </button>
          )}

          {!soportaReconocimiento && (
            <p className="mt-4 max-w-[52ch] border-l-2 border-signal pl-3 text-sm leading-6 text-muted">
              Tu navegador no soporta reconocimiento de voz. Puedes escribir tu
              duda o elegir un tema de la lista.
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 max-w-[52ch] border-l-2 border-signal pl-3 text-sm leading-6 text-ink"
            >
              {error}
            </p>
          )}

          <form
            role="search"
            aria-label="Buscar tema por texto"
            onSubmit={manejarEnvio}
            className="mt-6"
          >
            <label
              htmlFor="busqueda-texto"
              className="block font-mono text-xs text-faint"
            >
              Escribe tu duda
            </label>
            <div className="mt-2 flex items-center gap-3 border-b border-line-strong pb-2 transition-colors focus-within:border-signal">
              <span
                aria-hidden="true"
                className="font-mono text-sm text-signal"
              >
                ›
              </span>
              <input
                id="busqueda-texto"
                type="text"
                name="consulta"
                autoComplete="off"
                value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
                placeholder="variables, ciclos, funciones…"
                className="min-h-11 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-faint"
              />
              <button
                type="submit"
                className="min-h-11 border border-line-strong px-4 font-mono text-xs text-ink transition-colors hover:border-signal hover:text-signal"
              >
                Buscar
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

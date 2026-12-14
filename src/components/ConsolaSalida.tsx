type ConsolaSalidaProps = {
  salida: string;
  error: string | null;
  ejecutando: boolean;
  onLimpiar: () => void;
};

export function ConsolaSalida({
  salida,
  error,
  ejecutando,
  onLimpiar,
}: ConsolaSalidaProps) {
  const hayContenido = Boolean(salida || error);

  return (
    <section
      aria-label="Consola de salida"
      className="flex h-56 min-h-0 flex-col overflow-hidden rounded-sm border border-line bg-surface lg:h-full"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-4 py-2">
        <div className="flex items-baseline gap-2">
          <h2 className="font-mono text-[10px] text-faint">Consola</h2>
          <span className="font-mono text-[10px] text-faint/70">simulada</span>
        </div>

        {hayContenido && (
          <button
            type="button"
            onClick={onLimpiar}
            className="min-h-7 rounded-sm px-2 font-mono text-[10px] text-faint transition-colors hover:text-ink"
          >
            Limpiar
          </button>
        )}
      </div>

      <div
        role="log"
        aria-live="polite"
        aria-busy={ejecutando}
        aria-label="Salida del programa"
        className="min-h-0 flex-1 overflow-auto overscroll-contain p-4 font-mono text-[13px] leading-6"
      >
        {ejecutando ? (
          <p className="text-faint">Ejecutando…</p>
        ) : error ? (
          <p className="text-signal">error: {error}</p>
        ) : salida ? (
          <pre translate="no" className="whitespace-pre-wrap text-ink">
            {salida}
          </pre>
        ) : (
          <p className="text-faint">› Listo para ejecutar…</p>
        )}
      </div>
    </section>
  );
}

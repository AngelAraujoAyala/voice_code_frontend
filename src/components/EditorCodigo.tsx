type EditorCodigoProps = {
  codigo: string;
  ejecutando: boolean;
  onCambiarCodigo: (nuevoCodigo: string) => void;
  onEjecutar: () => void;
};

export function EditorCodigo({
  codigo,
  ejecutando,
  onCambiarCodigo,
  onEjecutar,
}: EditorCodigoProps) {
  return (
    <section
      aria-label="Editor de código C++"
      className="flex h-80 min-h-0 flex-col overflow-hidden rounded-sm border border-line bg-night lg:h-full"
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4 py-2">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-signal/70"
          />
          <span translate="no" className="truncate text-muted">
            main.cpp
          </span>
          <span className="hidden text-[10px] text-faint sm:inline">C++</span>
        </div>

        <button
          type="button"
          onClick={onEjecutar}
          disabled={ejecutando}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-sm bg-signal px-3 font-mono text-[11px] font-medium text-night transition-colors hover:bg-signal/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span aria-hidden="true" className="text-[10px]">
            ▶
          </span>
          {ejecutando ? 'Ejecutando…' : 'Ejecutar'}
        </button>
      </div>

      <label htmlFor="editor-cpp" className="sr-only">
        Código fuente en C++
      </label>
      <textarea
        id="editor-cpp"
        name="codigo"
        value={codigo}
        onChange={(e) => onCambiarCodigo(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        translate="no"
        placeholder="#include <iostream>"
        className="min-h-0 w-full flex-1 resize-none bg-night p-4 font-mono text-[13px] leading-6 text-ink [tab-size:4] placeholder:text-faint focus-visible:shadow-[inset_0_0_0_2px_var(--color-signal)] focus-visible:outline-none sm:p-5"
      />
    </section>
  );
}

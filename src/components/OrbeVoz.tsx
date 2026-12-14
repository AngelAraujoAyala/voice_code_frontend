export type EstadoOrbe = 'inactivo' | 'escuchando' | 'hablando';

type OrbeVozProps = {
  estado: EstadoOrbe;
  className?: string;
};

/**
 * Indicador visual de voz: núcleo azul con ondas que se difuminan.
 * No es interactivo; el control vive en el botón que lo envuelve.
 */
export function OrbeVoz({ estado, className = '' }: OrbeVozProps) {
  const activo = estado !== 'inactivo';
  const hablando = estado === 'hablando';

  return (
    <span
      aria-hidden="true"
      data-estado={estado}
      className={`orbe size-full ${activo ? 'orbe-activo' : ''} ${hablando ? 'orbe-habla' : ''} ${className}`}
    >
      <span className="orbe-halo" />
      <span className="orbe-anillo orbe-anillo-1" />
      <span className="orbe-anillo orbe-anillo-2" />
      <span className="orbe-anillo orbe-anillo-3" />
      <span className="orbe-nucleo" />
    </span>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { ControlVoz } from './components/ControlVoz';
import { ListaTemas } from './components/ListaTemas';
import { VisorLeccion } from './components/VisorLeccion';
import { useVoz } from './hooks/useVoz';
import { buscarLeccion } from './lib/buscarLeccion';
import { obtenerLecciones } from './services/leccionesService';
import { guardarProgreso } from './services/progresoService';
import type { Leccion } from './types/leccion';

export function App() {
  const [lecciones, setLecciones] = useState<Leccion[]>([]);
  const [leccionActiva, setLeccionActiva] = useState<Leccion | null>(null);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [ultimaConsulta, setUltimaConsulta] = useState('');

  useEffect(() => {
    void obtenerLecciones().then((data) => {
      setLecciones(data);
    });
  }, []);

  const seleccionarLeccion = useCallback(
    (leccion: Leccion, leer: (texto: string) => void) => {
      setLeccionActiva(leccion);
      setNoEncontrado(false);
      leer(leccion.voz);
      void guardarProgreso(leccion.id);
    },
    [],
  );

  const procesarConsulta = useCallback(
    (texto: string, leer: (texto: string) => void) => {
      setUltimaConsulta(texto);
      const encontrada = buscarLeccion(texto, lecciones);
      if (encontrada) {
        seleccionarLeccion(encontrada, leer);
      } else {
        setLeccionActiva(null);
        setNoEncontrado(true);
        const temas = lecciones.map((l) => l.titulo).join(', ');
        leer(
          `No encontré una lección sobre ${texto}. Los temas disponibles son: ${temas}.`,
        );
      }
    },
    [lecciones, seleccionarLeccion],
  );

  const hablarRef = useRef<(texto: string) => void>(() => {});

  const {
    soportaReconocimiento,
    escuchando,
    hablando,
    error,
    iniciarEscucha,
    detenerEscucha,
    hablar,
    detenerLectura,
  } = useVoz((transcripcion) => {
    procesarConsulta(transcripcion, hablarRef.current);
  });

  useEffect(() => {
    hablarRef.current = hablar;
  }, [hablar]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col pr-[max(1.25rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))]">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-signal focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-ink"
      >
        Saltar al contenido
      </a>

      <header className="flex items-baseline justify-between gap-4 border-b border-line py-5">
        <h1 className="font-mono text-base tracking-tight">
          <span aria-hidden="true" translate="no">
            voicecode<span className="text-signal">.</span>
          </span>
          <span className="sr-only">
            VoiceCode, asistente de voz para aprender C++
          </span>
        </h1>
        <p className="hidden font-mono text-[11px] text-faint sm:block">
          Aprende lo básico de C++ hablando
        </p>
      </header>

      <main
        id="contenido"
        tabIndex={-1}
        className="grid flex-1 content-start gap-10 py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-10 lg:py-12"
      >
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <ControlVoz
            soportaReconocimiento={soportaReconocimiento}
            escuchando={escuchando}
            hablando={hablando}
            error={error}
            onIniciarEscucha={iniciarEscucha}
            onDetenerEscucha={detenerEscucha}
            onDetenerLectura={detenerLectura}
            onBuscarTexto={(texto) => procesarConsulta(texto, hablar)}
          />
        </div>

        <ListaTemas
          lecciones={lecciones}
          leccionActivaId={leccionActiva?.id ?? null}
          onSeleccionar={(leccion) => seleccionarLeccion(leccion, hablar)}
        />

        <div className="min-w-0 lg:col-start-2 lg:row-start-2">
          <VisorLeccion
            leccion={leccionActiva}
            noEncontrado={noEncontrado}
            ultimaConsulta={ultimaConsulta}
          />
        </div>
      </main>

      <footer className="border-t border-line py-5 font-mono text-[11px] text-faint">
        <p>
          Lecciones básicas de C++. La voz funciona mejor en Chrome y Edge.
        </p>
      </footer>
    </div>
  );
}

export default App;

import { useCallback, useEffect, useRef, useState } from 'react';
import { ConsolaSalida } from './components/ConsolaSalida';
import { ControlVoz } from './components/ControlVoz';
import { EditorCodigo } from './components/EditorCodigo';
import { ListaTemas } from './components/ListaTemas';
import { VisorLeccion } from './components/VisorLeccion';
import { LandingPage } from './components/landing/LandingPage';
import { codigoInicial } from './data/codigoInicial';
import { useVoz } from './hooks/useVoz';
import { buscarLeccion } from './lib/buscarLeccion';
import { ejecutarCodigoCpp } from './services/ejecucionService';
import {
  obtenerLecciones,
  obtenerNivelesDisponibles,
} from './services/leccionesService';
import { guardarProgreso } from './services/progresoService';
import type { Leccion, Nivel, NivelId } from './types/leccion';

export function App() {
  const [mostrarLanding, setMostrarLanding] = useState(true);
  const [niveles, setNiveles] = useState<Nivel[]>([]);
  const [nivelActivo, setNivelActivo] = useState<NivelId>('novato');
  const [lecciones, setLecciones] = useState<Leccion[]>([]);
  const [leccionActiva, setLeccionActiva] = useState<Leccion | null>(null);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [ultimaConsulta, setUltimaConsulta] = useState('');
  const [codigo, setCodigo] = useState(codigoInicial);
  const [salida, setSalida] = useState('');
  const [errorEjecucion, setErrorEjecucion] = useState<string | null>(null);
  const [ejecutando, setEjecutando] = useState(false);

  useEffect(() => {
    void obtenerNivelesDisponibles().then((data) => {
      setNiveles(data);
    });
  }, []);

  useEffect(() => {
    void obtenerLecciones(nivelActivo).then((data) => {
      setLecciones(data);
    });
  }, [nivelActivo]);

  const cambiarNivel = useCallback((nuevoNivel: NivelId) => {
    setNivelActivo(nuevoNivel);
    setLeccionActiva(null);
    setNoEncontrado(false);
  }, []);

  const seleccionarLeccion = useCallback(
    (leccion: Leccion, leer: (texto: string) => void) => {
      setLeccionActiva(leccion);
      setNoEncontrado(false);
      setCodigo(leccion.codigo);
      setSalida('');
      setErrorEjecucion(null);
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

  const ejecutarCodigo = useCallback(async () => {
    setEjecutando(true);
    setSalida('');
    setErrorEjecucion(null);

    try {
      const resultado = await ejecutarCodigoCpp(codigo);
      setSalida(resultado.salida);
      setErrorEjecucion(resultado.error);
    } catch {
      setErrorEjecucion('No se pudo ejecutar el código. Inténtalo otra vez.');
    } finally {
      setEjecutando(false);
    }
  }, [codigo]);

  const limpiarConsola = useCallback(() => {
    setSalida('');
    setErrorEjecucion(null);
  }, []);

  if (mostrarLanding) {
    return <LandingPage onEmpezar={() => setMostrarLanding(false)} />;
  }

  return (
    <div className="flex min-h-dvh flex-col bg-night pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] text-ink pr-[env(safe-area-inset-right)] lg:h-dvh lg:overflow-hidden">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:border focus:border-signal focus:bg-surface focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-ink"
      >
        Saltar al contenido
      </a>

      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
        <h1 className="flex items-baseline gap-2.5 font-mono text-sm tracking-tight">
          <span aria-hidden="true" translate="no">
            voicecode<span className="text-signal">.</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden text-[10px] tracking-wide text-faint sm:inline"
          >
            studio
          </span>
          <span className="sr-only">
            VoiceCode Studio, asistente de voz para aprender C++
          </span>
        </h1>

        <p className="hidden font-mono text-[10px] text-faint sm:block">
          C++ · lecciones y editor
        </p>
      </header>

      <main
        id="contenido"
        tabIndex={-1}
        className="grid min-h-0 flex-1 content-start gap-3 p-3 focus-visible:shadow-[inset_0_0_0_2px_var(--color-signal)] focus-visible:outline-none sm:p-4 lg:grid-cols-[minmax(17rem,30%)_minmax(0,1fr)] lg:gap-4 lg:content-stretch"
      >
        <aside
          aria-label="Asistente de voz"
          className="flex min-h-0 flex-col overflow-hidden rounded-sm border border-line bg-surface"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2">
            <h2 className="font-mono text-[10px] text-faint">Asistente</h2>
            <span className="font-mono text-[10px] text-faint/70">voz es-MX</span>
          </div>

          <div className="flex flex-col gap-4 overflow-y-auto overscroll-contain p-4 lg:min-h-0 lg:flex-1">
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

            <div className="border-t border-line pt-4">
              <ListaTemas
                lecciones={lecciones}
                leccionActivaId={leccionActiva?.id ?? null}
                niveles={niveles}
                nivelActivo={nivelActivo}
                onCambiarNivel={cambiarNivel}
                onSeleccionar={(leccion) => seleccionarLeccion(leccion, hablar)}
              />
            </div>

            <div className="border-t border-line pt-4">
              <VisorLeccion
                leccion={leccionActiva}
                noEncontrado={noEncontrado}
                ultimaConsulta={ultimaConsulta}
              />
            </div>
          </div>
        </aside>

        <div className="grid min-h-0 gap-3 lg:grid-rows-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-4">
          <EditorCodigo
            codigo={codigo}
            ejecutando={ejecutando}
            onCambiarCodigo={setCodigo}
            onEjecutar={() => {
              void ejecutarCodigo();
            }}
          />

          <ConsolaSalida
            salida={salida}
            error={errorEjecucion}
            ejecutando={ejecutando}
            onLimpiar={limpiarConsola}
          />
        </div>
      </main>

      <footer className="flex shrink-0 items-center justify-between gap-4 border-t border-line px-4 py-2 font-mono text-[10px] text-faint sm:px-6">
        <p>Lecciones básicas de C++</p>
        <p className="hidden sm:block">
          La voz funciona mejor en Chrome y Edge
        </p>
      </footer>
    </div>
  );
}

export default App;

import { useCallback, useEffect, useRef, useState } from 'react';

type SpeechRecognitionErrorEventLike = {
  error: string;
};

type SpeechRecognitionResultEventLike = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function obtenerSpeechRecognition(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function useVoz(onResultado?: (texto: string) => void) {
  const [escuchando, setEscuchando] = useState(false);
  const [hablando, setHablando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const onResultadoRef = useRef(onResultado);

  useEffect(() => {
    onResultadoRef.current = onResultado;
  }, [onResultado]);

  const soportaReconocimiento = obtenerSpeechRecognition() !== null;
  const soportaSintesis =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const detenerLectura = useCallback(() => {
    if (!soportaSintesis) {
      return;
    }
    window.speechSynthesis.cancel();
    setHablando(false);
  }, [soportaSintesis]);

  const hablar = useCallback(
    (texto: string) => {
      if (!soportaSintesis) {
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(texto);
      utterance.lang = 'es-MX';
      utterance.onstart = () => setHablando(true);
      utterance.onend = () => setHablando(false);
      utterance.onerror = () => setHablando(false);
      window.speechSynthesis.speak(utterance);
    },
    [soportaSintesis],
  );

  const detenerEscucha = useCallback(() => {
    recognitionRef.current?.stop();
    setEscuchando(false);
  }, []);

  const iniciarEscucha = useCallback(() => {
    const Recognition = obtenerSpeechRecognition();
    if (!Recognition) {
      setError('Tu navegador no soporta reconocimiento de voz.');
      return;
    }

    detenerLectura();
    setError(null);

    const recognition = new Recognition();
    recognition.lang = 'es-MX';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setEscuchando(true);
    };

    recognition.onend = () => {
      setEscuchando(false);
    };

    recognition.onerror = (event) => {
      setEscuchando(false);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError(
          'Permiso de micrófono denegado. Habilítalo en tu navegador o usa el buscador de texto.',
        );
      } else if (event.error === 'no-speech') {
        setError('No se detectó voz. Intenta de nuevo.');
      } else {
        setError('Ocurrió un error al escuchar. Intenta de nuevo.');
      }
    };

    recognition.onresult = (event) => {
      const transcripcion = event.results[0]?.[0]?.transcript ?? '';
      if (transcripcion && onResultadoRef.current) {
        onResultadoRef.current(transcripcion);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [detenerLectura]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (soportaSintesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [soportaSintesis]);

  return {
    soportaReconocimiento,
    soportaSintesis,
    escuchando,
    hablando,
    error,
    iniciarEscucha,
    detenerEscucha,
    hablar,
    detenerLectura,
  };
}

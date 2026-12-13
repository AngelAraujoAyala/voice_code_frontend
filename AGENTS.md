# Reglas para agentes: voice_code_frontend
 
## Proyecto
 
Asistente de voz web que ayuda a aprender C++. El MVP **solo explica sintaxis y conceptos básicos**.
 
**Dentro del alcance**
- Temas: variables, tipos de datos, `cout`/`cin`, operadores, `if`, ciclos y funciones.
- Explicaciones y ejemplos hardcodeados.
- Entrada y salida de voz con la Web Speech API.
 
**Fuera del alcance (no implementar sin que se pida)**
- Integración con IA o APIs externas.
- Backend, base de datos, autenticación.
- Compilar o ejecutar código C++.
- App móvil.
 
## Stack
 
- React + TypeScript + Vite.
- Web Speech API: `SpeechSynthesis` y `SpeechRecognition`, con `lang = "es-MX"`.
- npm como gestor de paquetes.
 
## Estructura
 
```
src/
  data/lecciones.ts     # contenido de las lecciones
  hooks/useVoz.ts       # única capa que toca la Web Speech API
  lib/buscarLeccion.ts  # relaciona lo dicho con una lección
  services/             # acceso a datos (hoy localStorage, después la API)
  components/           # componentes de interfaz
  App.tsx
```
 
## Persistencia
 
**Fase actual:** todo lo que la app necesite guardar (progreso, preferencias, historial) va en `localStorage`. El contenido de las lecciones sigue en `data/`.
 
**Fase futura:** se migrará a una API en NestJS con base de datos PostgreSQL. No implementarla hasta que se pida.
 
Reglas para facilitar la migración:
 
- Ningún componente ni hook usa `localStorage` directamente; todo pasa por `src/services/`.
- Los servicios exponen interfaces **asíncronas** (devuelven `Promise`), aunque hoy la respuesta sea inmediata.
- Las lecciones también se obtienen mediante un servicio, para poder pedirlas después a la API.
- `buscarLeccion` recibe las lecciones como parámetro; no las importa directamente.
- Cada registro tiene un `id` de tipo texto (UUID con `crypto.randomUUID()` para los que se generen) y fechas en formato ISO 8601.
- Guardar solo datos serializables en JSON, con claves con prefijo y versión, por ejemplo `voiceCode:v1:progreso`.
- Manejar datos ausentes o corruptos y errores de escritura sin que la app se rompa.
- No guardar contraseñas, tokens ni datos sensibles en `localStorage`.
 
## Reglas de código
 
- TypeScript en modo estricto. No usar `any`.
- Componentes funcionales con hooks, pequeños y con una sola responsabilidad.
- Componentes en `PascalCase`; funciones y variables en `camelCase`; hooks con prefijo `use`.
- El contenido de las lecciones va en `data/`, nunca escrito dentro de los componentes.
- Los componentes no llaman directamente a la Web Speech API; usan `useVoz`.
- `buscarLeccion` debe ser una función pura, para poder reemplazarla después por un backend.
 
## Lecciones
 
Cada lección sigue este tipo:
 
```ts
type Leccion = {
  id: string;
  titulo: string;
  palabrasClave: string[];
  voz: string;    // texto para leer en voz alta, sin símbolos
  codigo: string; // ejemplo que se muestra en pantalla
};
```
 
- Escribir en español claro, para principiantes.
- No leer código símbolo por símbolo.
- Los ejemplos de C++ deben ser correctos, compilables y usar `std::` en lugar de `using namespace std;`. Si son fragmentos, deben compilar dentro de `main` con sus `#include`.
 
## Voz y accesibilidad
 
- Si el navegador no soporta reconocimiento de voz, la app debe seguir funcionando con botones o texto.
- Manejar el permiso de micrófono denegado con un mensaje claro.
- Activar el micrófono solo cuando el usuario lo pida.
- Permitir detener la lectura en cualquier momento.
- Si no se encuentra una lección, decirlo y sugerir temas disponibles.
 
## Forma de trabajar
 
- Revisar el código existente antes de modificarlo.
- Hacer cambios pequeños, limitados a lo que se pidió.
- Preguntar antes de agregar dependencias o cambiar la estructura.
- No subir secretos ni archivos `.env` al repositorio.
- No hacer `commit` ni `push` sin autorización.
 
## Antes de dar una tarea por terminada
 
1. `npm run lint` sin errores.
2. `npm run build` sin errores.
3. Indicar qué se probó y qué no. La voz requiere prueba manual en el navegador (Chrome).
4. Resumir los archivos modificados.
 
# PlayLearn Go

Aplicacion web en JavaScript vanilla para practicar y aprender ingles. El progreso se guarda en `localStorage` y puede desplegarse directamente en GitHub Pages.

## Ejecutar localmente

No requiere instalacion ni build. Abre `index.html` directamente o sirve la carpeta con una extension de servidor local:

```powershell
python -m http.server 8080
```

Luego abre `http://localhost:8080`.

## Arquitectura

- `index.html`: estructura semantica, vistas y puntos de conexion con la interfaz.
- `assets/styles/main.css`: variables de tema, estilos responsivos y componentes visuales.
- `src/data/catalogs.js`: catalogos con 63 verbos y 84 ejercicios, además de logros.
- `src/core/app.js`: orquestador de la aplicación, estado de navegación y coordinación de vistas.
- `src/core/storage.js`: persistencia de estado y datos personalizados en `localStorage`.
- `src/core/effects.js`: audio y animaciones compartidas.
- `src/core/utils.js`: utilidades puras reutilizables.
- `src/core/data-loader.js`: carga, normalización y auditoría de datos.
- `src/features/verb-questions.js`: generación completa de preguntas de verbos.
- `src/features/achievements.js`: reglas de desbloqueo de logros.
- `src/features/session-service.js`: creación y repetición de sesiones.
- `src/features/quiz-engine.js`: validación, puntuación y cierre de preguntas.
- `src/features/progress-views.js`: logros, récords e historial.
- `src/features/settings-controller.js`: perfil, metas, respaldos y JSON.
- `docs/architecture.md`: decisiones y límites de la arquitectura.

## Datos y persistencia

La aplicacion utiliza claves versionadas de `localStorage`. Los datos editables pueden exportarse e importarse desde la interfaz mediante archivos JSON.

## Convenciones

- JavaScript vanilla, sin frameworks ni herramientas de build obligatorias.
- Funciones publicas del controlador disponibles mediante `window.App` para mantener compatibilidad con los manejadores actuales.
- Separacion de datos, estilos y control principal.
- Los datos compartidos se exponen mediante `window.PlayLearnGoData` para GitHub Pages y carga sin bundler.
- Los cambios futuros deben conservar las claves existentes de `localStorage` o incluir migracion.

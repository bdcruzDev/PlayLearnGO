# Arquitectura de PlayLearn Go

## Objetivo

Mantener una aplicacion local y desplegable sin build, evitando dependencias externas mientras se separan claramente responsabilidades preparadas para crecimiento.

## Cargas

El navegador carga los recursos en este orden:

1. `assets/styles/main.css`
2. `src/data/catalogs.js`
3. `src/core/app.js`

Este orden permite que los catalogos existan antes de inicializar el controlador principal.

## Responsabilidades

### Entrada y vistas

`index.html` contiene el markup estable de las vistas y los modales. Los cambios visuales pueden añadirse sin tocar los datos o el estado.

### Datos

`src/data/catalogs.js` concentra verbos, ejercicios y catalogos de logros. Nuevas fuentes deberian mantenerse como datos puros y no ejecutar UI.

### Core

- `src/core/app.js` orquesta estado, navegación, sesiones y vistas.
- `src/core/storage.js` administra `localStorage` sin conocer DOM.
- `src/core/effects.js` encapsula audio y confeti.
- `src/core/utils.js` contiene operaciones puras reutilizables.
- `src/core/data-loader.js` normaliza y audita verbos y ejercicios.

### Features

- `src/features/verb-questions.js` genera todos los submodos de verbos.
- `src/features/achievements.js` evalúa desbloqueos y mantiene separado el catálogo de la interfaz.
- `src/features/session-service.js` crea sesiones y evita estados duplicados.
- `src/features/quiz-engine.js` concentra validación, puntuación y cierre.
- `src/features/progress-views.js` renderiza logros, récords e historial.
- `src/features/settings-controller.js` administra perfil, metas, respaldos e inspector JSON.

`App` debe conservar solo estado compartido, fachadas públicas y coordinación mínima entre módulos.

Nuevas capacidades deben seguir el mismo patrón: una API global pequeña para carga clásica sin bundler, una responsabilidad única y delegación desde `App`.

## Evolucion recomendada

La siguiente fase puede introducir modulos ES cuando se migre a un servidor de desarrollo o compilacion. Antes de ello, evitar duplicar fuentes de datos y conservar un unico controlador compartido.

## Persistencia

La clave principal es `playlearn_go_state_v1`. Los nuevos cambios de esquema deben hacer lectura defensiva y normalizar datos antiguos antes de usarlos.

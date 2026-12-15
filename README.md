# Interact2Hack · Proyecto final

**Integrantes:** Manuel Rosero y Geovana Montenegro.

Manuel Rosero y Geovana Montenegro presentan la app del hackatón. Incluye agenda, retos, mapa del campus, anuncios y panel de administración.

- [Respuestas del cliente](docs/cliente/respuestas.md)
- [PRD de Interact2Hack](docs/prd/interact2hack.md)
- [Brief de diseño](docs/diseno/BRIEF.md)
- [Brand board](docs/diseno/brand-board.html)
- [Especificación del sistema de diseño](DESIGN.md)
- [App Expo, Firebase y cuentas de prueba](app-expo/README.md)
- [Historias de estudiante](docs/historias/mvp.md), [historias de operación](docs/historias/operacion.md) y [especificaciones](docs/specs/)
- [Capturas y verificación](docs/capturas/README.md)
- [Preguntas abiertas para la revisión del Avance 3](docs/prd/preguntas-avance-3.md)

Descarga `docs/diseno/brand-board.html` y ábrelo en el navegador. El HTML incluye el brief y sus imágenes. Los componentes de Expo se describen en [el diseño de la app](app-expo/DESIGN.md).

## Demostración en Expo Go

Desde `app-expo`, ejecuta `npm ci` y después `npx expo start --go`. Escanea el QR con el teléfono en la misma red. Para abrir la versión web, usa `npm run web`.

Para sincronizar cuentas y publicaciones con Firebase, copia `app-expo/.env.example` a `app-expo/.env.local` y completa la configuración de tu proyecto siguiendo la [guía de Firebase de la app](app-expo/README.md#firebase). En Expo Go se usa correo y contraseña. Google está disponible en web. En modo demostración, las cuentas y publicaciones son ficticias y los cambios se guardan en el dispositivo.

## Estado de la entrega

El menú de estudiante tiene ocho destinos. Auspiciantes y Mentores muestran las fichas publicadas desde el panel de administración y un estado vacío con Nooby cuando todavía no hay fichas. Las notificaciones push y la exportación a Excel quedan pendientes. El equipo comprobó en el iPhone la navegación, el mapa y el panel de administración. La prueba de error y reintento y las capturas que aún faltan se enumeran en el [registro de verificación](docs/capturas/README.md).

## Uso de IA

Consulta el [registro de pedidos, aportes y correcciones del equipo](docs/IA.md).

# DESIGN.md · Interact2Hack

Propuesta del Avance 2. Consulta el [brand board](docs/diseno/brand-board.html) y el [brief](docs/diseno/BRIEF.md).

## 1. Principios

1. Prioriza agenda, retos y mapa en la navegación para encontrarlos entre actividades.
2. Presenta horario y sala como datos que se leen de un vistazo.
3. Explica cada estado con texto y ofrece recuperación cuando sea posible.
4. Reserva la presencia de Nooby para bienvenida y ayuda contextual.

## 2. Tokens

| Color | Valor | Uso |
|---|---|---|
| fondo | #100C1C | Fondo general |
| superficie | #201832 | Tarjetas y campos |
| tinta | #FFF9FF | Texto principal sobre fondo y superficie |
| secundario | #DDD2EC | Texto secundario sobre fondo y superficie |
| borde | #9A8BAC | Contorno de controles sobre fondo y superficie |
| accion | #CDAAFF | Acción primaria y foco |
| lima | #B7F75A | Hora, etiqueta activa y acento |
| exito | #99EFBA | Texto de confirmación sobre superficie |
| error | #FFABB6 | Texto de error sobre superficie |
| aviso | #FFDA91 | Texto de aviso sobre superficie |

Usa tinta o secundario sobre fondo y superficie. Usa fondo como texto sobre accion o lima. Sobre superficies oscuras, accion también sirve para enlaces y lima para datos activos. Los estados se leen sobre superficie.

| Token | Valor | Uso |
|---|---|---|
| e4 | 4 | Separación de datos cortos |
| e8 | 8 | Elementos relacionados |
| e12 | 12 | Contenido de tarjeta |
| e16 | 16 | Margen de pantalla |
| e24 | 24 | Separación de grupos |
| e32 | 32 | Separación de secciones |
| r8 | 8 | Campos y botones |
| r16 | 16 | Tarjetas |
| toque | 44 | Alto y ancho mínimos de interacción |
| titulo | 32 / 36 / 800 | Título principal |
| subtitulo | 22 / 28 / 700 | Encabezado |
| cuerpo | 16 / 24 / 400 | Lectura general |
| etiqueta | 14 / 20 / 700 | Navegación y estados |
| dato | 18 / 24 / 700 | Hora y otros datos clave |

Tamaño de texto, interlínea y peso aparecen en ese orden. La familia es `system-ui, "Segoe UI", sans-serif`. Los datos usan cifras tabulares. Los tamaños de espacio, radio y toque se expresan en unidades de interfaz. Usa `e8` para el área de protección mínima de los recursos de marca.

## 3. Componentes

| Componente | Props | Estados | Regla |
|---|---|---|---|
| Bienvenida | logo, mascota, titulo | Arranque | Conserva la proporción del arte y anuncia el título una sola vez. |
| Encabezado | titulo, descripcion, volver? | Normal | Usa un título de pantalla y da un nombre a Volver. |
| Boton | etiqueta, accion, variante, estado | Normal, presionado, foco, cargando, deshabilitado | Anuncia carga y bloqueo. Mantiene visible la etiqueta. |
| CampoTexto | etiqueta, valor, tipo, ayuda?, error? | Vacío, editado, foco, error, deshabilitado | Asocia etiqueta y error. Conserva el valor en los errores recuperables. |
| Navegacion | destinos, activo | Activo, inactivo, foco | Cada destino tiene etiqueta. Anuncia el destino actual. |
| TarjetaActividad | titulo, hora, lugar | Informativa | Lee título, hora y lugar. El nombre de sala coincide con el mapa. |
| TarjetaReto | titulo, resumen | Informativa | Expone información general de la edición. |
| TarjetaAnuncio | titulo, mensaje, importante | General, importante | Identifica un aviso importante con la palabra «Importante». |
| TarjetaAliado | nombre, tipo, imagen?, ubicacion?, accion? | Auspiciante, mentor | La acción identifica la ficha. WhatsApp se ofrece solo con autorización. |
| PuntoMapa | numero, lugar, accion | Normal, seleccionado, foco | Nombra número y lugar. La lista textual replica los puntos como propuesta. |
| EstadoPantalla | tipo, titulo, detalle, accion?, mascota? | Carga, vacío, error, aviso, éxito | Anuncia cambios de estado y permite reintentar errores recuperables. |

## 4. Pantallas

| Pantalla | Componentes |
|---|---|
| Splash | Bienvenida con el logo oficial y Nooby en pose de celebración. Presentación estática. |
| Registro | Encabezado, CampoTexto con etiquetas visibles para nombre, correo y teléfono, Boton y EstadoPantalla. En el prototipo de registro por correo también se muestran contraseña y elección de reto. El inicio de sesión es un formulario separado. |
| Agenda | Encabezado, TarjetaActividad, Navegacion, EstadoPantalla. |
| Retos | Encabezado, TarjetaReto, Navegacion, EstadoPantalla. |
| Mapa | Encabezado, PuntoMapa, Navegacion, EstadoPantalla. La lista textual es una propuesta a validar. |
| Auspiciantes y Mentores | Pantallas separadas con encabezado, navegación y fichas de consulta. Nooby acompaña el estado vacío. En administración, cada sección usa un formulario con Campos de texto y botones para publicar o editar. |
| Anuncios | Encabezado, TarjetaAnuncio, Navegacion, EstadoPantalla con Nooby en vacío. |
| Perfil | Encabezado, CampoTexto en modo de lectura para datos privados, Navegacion, EstadoPantalla. La edición queda sujeta al PRD. |
| Pase | Encabezado, PaseQr y Navegacion. Propuesta del Avance 3. |

La navegación de estudiante contiene Agenda, Retos, Mapa, Anuncios, Pase, Perfil, Auspiciantes y Mentores. En móvil se muestran en dos filas de cuatro y en pantallas anchas se conservan en la barra lateral. Agenda es el destino inicial. El acceso sin cuenta está pendiente.

## 5. Logo y Nooby

Usa el logo blanco oficial sobre fondo o superficie sólidos, con un ancho mínimo de 112. Para Nooby estático, usa `nooby-pixel-celebracion.png`, la variante aprobada por el equipo para esta entrega mientras llega el archivo oficial. Usa fondo o superficie y un ancho mínimo de 120 en bienvenida y 80 en Anuncios. Mantén `e8` de espacio libre alrededor y conserva los píxeles, las proporciones y el encuadre. Trata la imagen como decorativa cuando solo acompaña un mensaje.

## 6. Voz y textos

Habla de tú y nombra la acción. Usa frases breves, con tono sereno durante fallas.

- Carga. «Cargando agenda…». El estado de carga puede mostrar a Nooby en ilustración 2D, corriendo en cuatro patas con el control verde como mochila, mediante `nooby-cargando.gif`. Usa `nooby-cargando.png` si se prefiere movimiento reducido. La imagen es decorativa y el texto de carga permanece visible.
- Vacío. «Todavía no hay anuncios. Aquí verás los avisos del evento.»
- Error. «No pudimos cargar la agenda. Revisa tu conexión e inténtalo de nuevo.» Acción «Reintentar».
- Aviso. «Sin conexión. Revisa tu conexión para actualizar la información».
- Éxito. «Registro completado».

## 7. Accesibilidad

Todo texto alcanza al menos 4,5:1 sobre su fondo documentado. Cada control tiene un área táctil de 44 × 44 como mínimo y foco visible. Conserva el texto de estado además del color. Permite aumentar el tamaño de letra, saltar líneas y recorrer controles en orden visual con teclado o lector. Anuncia las actualizaciones sin mover el foco en una carga normal.

## 8. Sí y no

| Sí | No |
|---|---|
| Mostrar hora y nombre de la sala en la tarjeta | Ocultar la sala detrás de un icono |
| Etiquetar un anuncio importante | Usar únicamente color para indicar importancia |
| Colocar logo y Nooby con espacio libre | Estirar, recolorear o recortar los archivos |
| Explicar la falla y ofrecer Reintentar | Dejar la pantalla en blanco |

## 9. Decisiones pendientes

El equipo aprobó la paleta, la tipografía, los tamaños y el uso de Nooby en pose de celebración para esta entrega.

- Organización. Entregar el archivo oficial de Nooby para una futura actualización.
- Equipo y organización. Validar el uso del mapa con lector de pantalla.
- Organización. Resolver las decisiones de acceso y edición del perfil definidas en el PRD.

# PRD de Interact2Hack

Fuente de las decisiones D1–D18: [respuestas del cliente](../cliente/respuestas.md).

## Control de cambios

| Etapa | Cambios |
| --- | --- |
| Avance 2 | Se registraron las decisiones D1–D18, las prioridades y los supuestos. |
| Avance 3 | Se incorporaron al prototipo el pase QR, las tutorías, los premios y la selección de reto como propuestas del equipo. |
| Entrega final | Se documentaron los ocho destinos de estudiante, las secciones diferidas, el mapa con pines y el acceso de prueba con Firebase. |

## 1. Resumen

La app de Interact2Hack permite a cualquier persona interesada consultar información del hackatón. Las tres prioridades para la apertura son consultar la información general de los retos, revisar la agenda y ubicar los espacios del evento en el mapa (preguntas 1 y 2).

## 2. El evento

Interact2Hack es un hackatón que se realiza en un campus. Su cronograma general incluye charlas con horario y lugar. La agenda y las salas serán fijas durante el evento. La organización explicará presencialmente los detalles de los retos. La formación de equipos, la asignación de retos y la entrega final se gestionarán fuera de la app (preguntas 3, 4, 8, 9 y 10).

## 3. Usuarios y roles

| Rol o público | Acceso y función |
|---|---|
| Usuario general | Acceso para cualquier persona interesada, incluidos participantes, mentores y público externo. Cualquiera puede registrarse, independientemente del pago de la entrada o de la inscripción al evento (preguntas 1 y 7). |
| Administrador | La organización recibe la cuenta administrativa. El administrador carga el cronograma antes del evento (preguntas 1 y 4). |
| Mentores, jueces y auspiciantes | Sus fichas son contenido de consulta. Los dos tipos de acceso definidos son usuario general y administrador (pregunta 1). |

## 4. Secciones de la app

| Sección | Qué hace | Qué muestra | Quién actualiza el contenido |
|---|---|---|---|
| Splash con Nooby | Presenta a Nooby al abrir la app y le da presencia también dentro de ella. | Una representación que conserva sus rasgos reconocibles. Se permiten nuevas poses o una versión en 3D. | La organización entrega los recursos gráficos y el equipo decide cómo presentar a Nooby (preguntas 6 y 16). |
| Registro e inicio de sesión | Permite el registro con correo o con Google, sin validar el pago de la entrada ni la inscripción al evento. El flujo de inicio de sesión queda en la sección 9. | El registro requiere nombre, correo y teléfono. | La persona proporciona sus datos al registrarse (pregunta 7). |
| Agenda | Permite consultar el cronograma general del hackatón. | Cada charla con su horario y lugar. | La organización entrega la agenda definitiva y el administrador la carga antes del evento (preguntas 4 y 8). |
| Retos | Permite consultar información general de la edición. | Información como la cantidad de retos. La organización explica los detalles presencialmente. | Supuesto del equipo: administración actualiza el contenido validado por la organización (preguntas 3 y 9). |
| Mapa interactivo | Permite ubicar en el campus los espacios indicados en la agenda. | Un mapa basado en el plano numerado de referencia. El equipo decide qué aparece al tocar un punto. | Supuesto del equipo: administración actualiza el plano y las ubicaciones con información de la organización (pregunta 10). |
| Auspiciantes y mentores | Abre la ficha de un auspiciante al seleccionar su logo, registra las visitas a cada ficha y permite consultar dónde encontrar a cada mentor. | Una ficha para conocer cada marca, con video opcional, y fichas de mentores con su ubicación durante el evento. El botón «Contactar por WhatsApp» aparece únicamente con autorización del mentor. | Supuesto del equipo: administración mantiene las fichas y verifica la autorización de cada mentor (preguntas 11 y 12). |
| Anuncios | Reúne los avisos generales y envía una notificación push cuando la organización marca un aviso como importante y la persona tiene las notificaciones habilitadas. | Todos los avisos generales. Las notificaciones pueden avisar del inicio de una charla o de la finalización de un reto con el teléfono bloqueado. | La organización marca los avisos importantes. La responsabilidad de redactarlos y publicarlos queda en la sección 9 (pregunta 13). |
| Perfil | Permite consultar los datos de la cuenta y contempla su desactivación y reactivación. | Nombre, correo y teléfono. El correo es privado y queda oculto a los demás usuarios generales. | La persona proporciona los datos en el registro. Los campos que podrá editar quedan en la sección 9 (preguntas 7, 14 y 15). |

## 5. Reglas de negocio

| ID | Pregunta | Decisión del cliente |
|---|---|---|
| D1 | 1 | La app está dirigida a cualquier persona interesada, incluidos participantes, mentores y público externo. Hay dos tipos de acceso y la organización recibe la cuenta administrativa. Las fichas de mentores, jueces y auspiciantes son de consulta. |
| D2 | 2 | Los retos, la agenda y el mapa tienen prioridad para la apertura. |
| D3 | 3 | La entrega final de los equipos se realiza fuera de la app. La app muestra información general de los retos, como su cantidad en la edición. |
| D4 | 4 | El administrador carga el cronograma antes del evento. La agenda y las salas son fijas durante el hackatón. La primera versión prescinde de un flujo de cambios de sala en vivo. |
| D5 | 5 | El acceso sin conexión es deseable. Ninguna sección, incluido el mapa, tiene que funcionar sin internet en la primera versión. |
| D6 | 6 | El equipo elige la presentación inicial de Nooby y le da presencia dentro de la app. Debe conservar sus rasgos reconocibles y puede usar nuevas poses o una versión en 3D. |
| D7 | 7 | Cualquiera puede registrarse por correo o con Google, independientemente del pago o la inscripción al evento. Se requieren nombre, correo y teléfono. |
| D8 | 8 | La agenda muestra el cronograma general y el horario y lugar de cada charla. La organización entrega la agenda definitiva para su carga previa. |
| D9 | 9 | La formación de equipos y la asignación de retos se gestionan fuera de la app. Los detalles de los retos se explican presencialmente. |
| D10 | 10 | El mapa permite ubicar los espacios indicados en la agenda y cuenta con un plano numerado de referencia. El equipo decide qué aparece al seleccionar un punto. |
| D11 | 11 | Al seleccionar un logo se abre la ficha de la marca. Se registran las visitas a cada ficha para informar a los auspiciantes sobre su visibilidad. El video es opcional. |
| D12 | 12 | Cada ficha de mentor indica dónde encontrarlo. El botón «Contactar por WhatsApp» solo aparece si el mentor autorizó compartir su contacto. |
| D13 | 13 | Todos los avisos generales se muestran en Anuncios. Si la organización marca uno como importante, se envía además una notificación push a quienes las hayan habilitado. |
| D14 | 14 | El perfil contiene nombre, correo y teléfono. Al desactivar la cuenta se conservan su registro y sus datos. Un nuevo registro con el mismo correo o la misma cuenta de Google reactiva la cuenta existente. |
| D15 | 15 | El correo pertenece al perfil privado y queda oculto a los demás usuarios generales. La organización solicita exportar los registros a Excel. |
| D16 | 16 | La organización comparte los recursos gráficos, incluidas ilustraciones de Nooby. El Instagram oficial sirve de referencia visual y las adaptaciones de Nooby conservan sus rasgos principales. |
| D17 | 17 | El mapa debe ayudar a orientarse a quien visita el campus por primera vez. |
| D18 | 18 | La organización revisará las descargas y las cuentas registradas para decidir si mantiene la app en futuras ediciones. También medirá las visitas a las fichas de auspiciantes. |

## 6. Alcance del MVP

### Imprescindible para el evento

- Consultar la información general de los retos (preguntas 2 y 3).
- Revisar el cronograma general precargado con el horario y lugar de cada charla (preguntas 2, 4 y 8).
- Ubicar en el mapa los espacios que aparecen en la agenda (preguntas 2 y 10).

### Puede esperar

- El acceso sin conexión es deseable y puede esperar después de la primera versión (pregunta 5).
- El video en las fichas de auspiciantes es opcional (pregunta 11).

### Fuera de alcance

- La formación de equipos, la asignación y explicación detallada de retos, y la entrega final se gestionan fuera de la app (preguntas 3 y 9).
- El flujo para cambiar una charla de sala en vivo queda fuera de la primera versión (pregunta 4).

### Prioridades adicionales propuestas por el equipo

| Prioridad | Alcance propuesto |
|---|---|
| Apertura | Bienvenida con Nooby, registro por correo con nombre, correo y teléfono, perfil con consulta de datos propios, avisos generales y administración básica de los contenidos de apertura. |
| Durante el evento | Fichas de auspiciantes y mentores, visitas a fichas, contacto autorizado y notificaciones de avisos importantes. |
| Después de la apertura | Acceso con Google, edición y desactivación/reactivación de cuenta y exportación a Excel, sujetos a validar el acceso y los datos autorizados. |

El pase QR, las tutorías, los premios y la selección de reto se muestran como propuestas del prototipo del Avance 3. Su inclusión y prioridad en el producto se deben validar con la organización.

## 7. Requisitos no funcionales

- **Restricción del encargo.** La app se construirá con React Native, Expo y Firebase.
- **Plataformas e idioma.** Pendientes de confirmar con la organización (sección 9).
- **Accesibilidad.** La propuesta de diseño exige contraste de texto de 4,5:1, controles de al menos 44 unidades y estados expresados con texto. El flujo del mapa con lector de pantalla se validará con la organización (pregunta 17).

- **Privacidad.** El correo se mantiene en el perfil privado del titular y queda oculto a los demás usuarios generales (pregunta 15).
- **Conservación de datos.** La desactivación conserva el registro y sus datos para poder reactivar la misma cuenta (pregunta 14).
- **Conectividad.** El funcionamiento sin conexión es deseable. Ninguna sección tiene ese requisito en la primera versión (pregunta 5).
- **Orientación.** El mapa debe permitir que una persona que visita el campus por primera vez localice los espacios de la agenda (preguntas 10 y 17).
- **Entrega de avisos.** Las notificaciones push de avisos importantes deben poder llegar con el teléfono bloqueado si la persona las habilitó (pregunta 13).
- **Identidad visual.** Las adaptaciones de Nooby deben conservar sus rasgos principales (preguntas 6 y 16).

## 8. Métricas de éxito

| Métrica | Uso previsto |
|---|---|
| Descargas de la app | Ayudar a decidir si se mantiene la app en futuras ediciones (pregunta 18). |
| Cantidad de cuentas registradas | Ayudar a decidir si se mantiene la app en futuras ediciones (pregunta 18). |
| Visitas a cada ficha de auspiciante | Informar a los auspiciantes sobre su visibilidad (preguntas 11 y 18). |

## 9. Supuestos y puntos abiertos

- Para la gestión de fichas, se propone que administración publique el nombre y la ubicación de cada mentor y elija si es general o pertenece a un reto. Los estudiantes ven las fichas generales y las de su reto. Cada auspiciante puede tener una imagen junto con su nombre y descripción. Las métricas de visitas, los videos y el contacto autorizado quedan pendientes.

La organización valida acceso, responsables editoriales, fichas de jueces, cuenta, exportación, prioridades y metas. El equipo propone el tratamiento de Nooby y la interacción del mapa. La organización valida con el equipo el recorrido accesible.

- **Datos del evento.** Confirmar con la organización las fechas, la duración, el nombre del campus, el número previsto de asistentes y la conectividad de la sede. La organización entregará la agenda definitiva y los recursos gráficos. Ya se cuenta con un plano numerado de referencia (preguntas 8, 10 y 16).
- **Acceso.** Queda por definir el flujo de inicio de sesión y qué secciones se pueden consultar sin una cuenta (preguntas 1 y 7).
- **Nooby.** El equipo debe elegir la presentación de apertura y concretar dónde aparecerá la mascota dentro de la app (preguntas 6 y 16).
- **Mapa.** El equipo propone que los puntos muestren indicaciones y un enlace al lugar en Google Maps. Queda pendiente validar el recorrido con lector de pantalla (preguntas 10 y 17).
- **Propuestas del prototipo.** El pase QR, la selección de reto al registrarse y los premios están disponibles en la demostración. La organización debe confirmar el alcance de estas funciones para el evento.
- **Responsables editoriales.** Validar el supuesto de administración de retos, mapa y fichas de auspiciantes y mentores. Acordar el responsable de las fichas de jueces y de redactar y publicar los avisos generales (preguntas 1, 3, 9–13).
- **Fichas de jueces.** Queda por definir dónde se consultarán y qué mostrarán (pregunta 1).
- **Cuenta.** Queda pendiente definir qué campos del perfil podrá editar el usuario y cómo se inicia la desactivación (pregunta 14).
- **Exportación a Excel.** Queda pendiente precisar si incluirá el correo y quién podrá acceder al archivo (pregunta 15).
- **Prioridad de lanzamiento.** Queda por definir qué otras funciones deben estar listas al abrir el evento además de las tres priorizadas, incluida la exportación solicitada (preguntas 2 y 15).
- **Plataformas, idioma y operación.** Confirmar con la organización los sistemas móviles admitidos, el idioma y si habrá objetivos de rendimiento o disponibilidad.
- **Metas de éxito.** El cliente no fijó metas numéricas para las métricas (pregunta 18).

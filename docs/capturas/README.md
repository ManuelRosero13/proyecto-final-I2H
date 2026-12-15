# Capturas y verificación en Expo Go

Tomar las capturas en el iPhone con datos de demostración. Este repositorio es público. Usar una cuenta de prueba y revisar que no aparezcan correos, teléfonos ni códigos QR reales.

| Flujo | Capturas previstas |
| --- | --- |
| Acceso | [Bienvenida](01-splash.jpeg), [inicio de sesión](02-inicio-sesion.jpeg) y [registro](03-registro.jpeg) |
| Estudiante | Ocho destinos documentados. Los premios visibles desde el menú ya aparecen en [Retos](05-retos.png). |
| Administración | [Panel](13-admin-panel.jpeg), [Agenda](14-admin-agenda.jpeg), [Asistencia](15-admin-verificar.jpeg), [Premios](16-admin-premios.jpeg) y [Avisos](17-admin-anuncios.jpeg). Pendientes: edición de retos y perfil de administración con el correo oculto. |
| Estados | `20-carga.png`, `21-vacio.png`, `22-error.png` |

## Estados del MVP

Pendiente en Expo Go para las nuevas pantallas de administración: abrir Mentores y Auspiciantes desde Panel, publicar una ficha ficticia en cada sección y editarla. Desde otra sesión de estudiante, comprobar que aparece una sola ficha por publicación y que se actualiza al editarla.

Para verificar la asignación, publicar un mentor de prueba en Apps y comprobar su visibilidad con estudiantes de Apps y Videojuegos. Cambiarlo a General y verificar que ambos lo vean. Para el auspiciante, adjuntar una imagen de prueba con la galería de Expo Go, guardar y comprobar que aparece en estudiante. Repetir al reemplazar y quitar la imagen.

Verificado en Expo Go desde un iPhone: [Agenda con actividades](04-agenda.png), [Auspiciantes sin fichas](10-auspiciantes.png) y [Mentores sin fichas](11-mentores.png). En ambas pantallas vacías aparecen Nooby, el mensaje correspondiente y el indicador de la pestaña activa. Queda pendiente capturar la carga y comprobar el error con recuperación.

La segunda tanda documenta [Retos con mentoría y premios](05-retos.png), [Mapa con cuatro pines y el Hall principal seleccionado](06-mapa.png) y [Anuncios con el aviso de check-in](07-anuncios.png). Manuel confirmó en Expo Go que al cambiar de pin se actualiza «Cómo llegar» y que el botón abre el lugar seleccionado en Google Maps.

[Pase](08-pase.png) y [Perfil](09-perfil.png) completan las ocho capturas del menú de estudiante. Se usó una cuenta de prueba.

En la computadora se simularon carga, error, reintento y vacío en los componentes compartidos. La prueba confirmó que un error oculta el mensaje de carga, que el botón ejecuta el reintento y que el aviso vacío aparece cuando termina la carga. La recuperación con Firestore en el iPhone sigue pendiente.

| Estado | Pasos en Expo Go | Resultado esperado |
| --- | --- | --- |
| Carga | Grabar la pantalla al recargar la app y volver a Agenda. Si Firebase responde rápido, revisar la grabación cuadro por cuadro. | Mientras se esperan los datos se lee «Cargando datos del evento…». Agenda, Retos y Anuncios esperan a que termine la consulta antes de mostrar sus avisos de vacío. |
| Vacío | Entrar a Auspiciantes y Mentores. Para Agenda, elegir un día sin actividades de la cuenta de prueba si hay uno disponible. | Nooby acompaña un mensaje que explica qué falta. |
| Error | Si se produce un error al consultar Firestore, comprobar el mensaje y pulsar «Reintentar carga». Para reproducirlo de forma controlada, usar un proyecto de pruebas aislado con permisos de lectura denegados temporalmente. | Se muestra el mensaje de error y el botón «Reintentar carga». Al volver a habilitar la lectura en el entorno de prueba y reintentar, se recuperan los datos. |

Firestore puede responder desde su caché al desconectar el teléfono, de modo que una prueba en modo avión no confirma por sí sola la pantalla de error.

# Interact2Hack 2027

Prototipo del Avance 3 de Manuel Rosero y Geovana Montenegro. La app del hackatón está hecha con Expo y sigue el [sistema Señal Neón](DESIGN.md). Las decisiones de producto y los temas por validar se registran en el [PRD](../docs/prd/interact2hack.md) y las [preguntas de revisión](../docs/prd/preguntas-avance-3.md).

## Cómo abrirla

```bash
npm ci
npx expo start
```

Ejecuta los comandos desde esta carpeta y abre el QR en un dispositivo compatible con el SDK del proyecto. Para probar en el navegador, usa `npm run web`.

## Cuentas de prueba

Contraseña de las tres: `hack2027`

| Persona | Correo | Qué ve |
| --- | --- | --- |
| Sofía Andrade | sofia@usfq.edu.ec | Solo el reto de videojuegos |
| Mateo Villacís | mateo@usfq.edu.ec | Solo el reto de apps |
| Ana Ruiz | admin@interact2hack.com | Panel para publicar |

Al crear una cuenta nueva se elige un reto. La agenda mezcla lo general (check-in, comida, premiación) con lo del reto. Las cuentas de la tabla son ficticias y aparecen en modo demostración.

## Qué puede hacer la administración

Publicar y quitar actividades, premios y avisos; editar el texto de cada reto; cambiar el reto de un estudiante; verificar el pase (QR o código) y anotar una tutoría.

En modo demostración, los datos viven en el dispositivo. Con Firebase configurado, las cuentas se gestionan en Authentication y los cambios de contenido se sincronizan mediante Firestore.

## Firebase

1. En Firebase Console, abre **Configuración del proyecto → General → Tus apps** y selecciona la app web. Si aún no existe, regístrala con el icono `</>`.
2. Copia `.env.example` a `.env.local` en la carpeta `app-expo` y completa las cuatro variables a partir de la configuración del SDK. Reinicia Expo.
3. Habilita **Correo electrónico/contraseña** en Authentication y crea la base de datos de Firestore. Desde `app-expo`, publica las reglas con `firebase deploy --only firestore:rules --project <id-del-proyecto>`, con la CLI autenticada en el proyecto del equipo.
4. Para distinguir una cuenta de administración, asígnale la propiedad personalizada `admin: true` desde un entorno de confianza con Firebase Admin SDK. En Firestore, crea su documento `usuarios/<UID>` con `id` igual al UID, `rol: "admin"`, `activo: true`, `nombre`, `correo` y `telefono`. Vuelve a iniciar sesión después de asignar el rol.
5. Si el proyecto está vacío, entra como administrador y pulsa **Cargar datos de ejemplo faltantes** en Perfil. Son publicaciones ficticias y esta acción conserva los documentos existentes.

Verifica en dos dispositivos: crea una cuenta de estudiante, publica un anuncio desde la sesión de administración y revisa que aparezca en la sesión de estudiante. Tras validar el pase, comprueba que el estudiante recibe el material de su reto. Los valores de configuración local y las credenciales de servicio quedan fuera de Git.

En Expo web, **Continuar con Google** usa el proveedor del proyecto Firebase. Habilita Google en Authentication y autoriza el dominio desde el que sirves la app. El primer acceso pide completar el teléfono y elegir un reto cuando la organización ya los publicó. En Expo Go se usa correo y contraseña. Para el flujo nativo de Google se requiere un build de desarrollo y sus clientes OAuth.

## Mapa del campus

La foto del campus incluye pines en el Hall principal, Galileo, Darwin y el Coliseo. Cada pin y cada opción de Espacios actualizan las indicaciones y el botón «Abrir en Google Maps». Los demás destinos se seleccionan desde Espacios.

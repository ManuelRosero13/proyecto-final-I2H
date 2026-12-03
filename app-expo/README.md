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

Al crear una cuenta nueva se elige un reto. El inicio muestra ese reto, la cuenta regresiva y la siguiente actividad. La agenda mezcla lo general (check-in, comida, premiación) con lo del reto.

## Qué puede hacer la administración

Publicar y quitar actividades, premios y avisos; editar el texto de cada reto; cambiar el reto de un estudiante; verificar el pase (QR o código) y anotar una tutoría.

Los datos viven en este navegador. Entra como administración, publica algo, cierra sesión y entra como Sofía o Mateo para verlo. Dos navegadores distintos no comparten los cambios: eso queda para cuando se conecte Firebase.

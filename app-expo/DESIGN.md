# DESIGN.md · App Interact2Hack 2027

Sistema de diseño de la app, basado en "Señal Neón" v1.0 (brandboard del cliente). Léelo antes de crear o modificar cualquier pantalla, componente o tema.

- **Para personas:** `docs/diseno/brand-board.html` muestra este mismo sistema.
- **Fuente de verdad de los valores (desde el Avance 3):** `src/tema/`. Este documento explica las decisiones.
- **Si algo no está aquí:** no lo inventes. Usa el componente o token más cercano y anota el hueco en "Decisiones pendientes".

## 1. Principios

1. **El negro manda.** Toda pantalla parte de `colores.fondo`. La profundidad viene del brillo morado y de la jerarquía, nunca de sombras ni de fondos claros.
2. **Una sola señal por pantalla.** Como máximo un bloque sólido morado: la acción o el aviso más importante. Si hay dos, ninguna destaca.
3. **Lima es "ahora".** `colores.acento` marca un solo dato vivo por vista: la actividad en curso, la pestaña activa, el estado abierto. Nunca es un fondo grande.
4. **Legible a las 3 de la madrugada.** Texto de cuerpo de 15 o más, contraste alto y nada que dependa de matices de color.
5. **Nooby acompaña, no interrumpe.** Aparece en el splash, en la carga y en los vacíos; nunca encima de información.

## 2. Tokens

Se exportarán desde `src/tema/index.ts` como `colores`, `espacio`, `radio`, `texto` y `toque`. Ningún archivo fuera de `src/tema/` escribe un color en hexadecimal ni un tamaño suelto.

### 2.1 Colores

| Token | Valor | Uso | Contraste |
| --- | --- | --- | --- |
| `colores.fondo` | `#050307` | Fondo de toda pantalla | , |
| `colores.superficie` | `#0B0612` | Tarjetas, campos, barra de pestañas | , |
| `colores.texto` | `#FFFFFF` | Texto principal | 20,5:1 sobre fondo |
| `colores.textoSuave` | `#A5A4A6` | Texto secundario (blanco al 64 %): lugar, notas | 8,3:1 sobre fondo |
| `colores.primario` | `#A46CFB` | Marca: acción principal, kickers, enlaces, tarjeta señal | 6,0:1 sobre fondo (como texto) |
| `colores.tinta` | `#0B0612` | Texto sobre `primario` y sobre `acento` | 5,8:1 sobre primario · 13,3:1 sobre acento |
| `colores.primarioProfundo` | `#5B2BB5` | Decorativo: avatares, fases, grado. **Nunca texto** | 2,4:1 sobre fondo |
| `colores.acento` | `#5CF000` | "Ahora": actividad en curso, pestaña activa, estado abierto | 13,6:1 sobre fondo |
| `colores.borde` | `#FFFFFF` al 14 % | Separadores y borde de tarjetas | , |
| `colores.bordeControl` | `#FFFFFF` al 50 % (≈ `#828183`) | Borde de campos y controles | 5,3:1 sobre fondo |
| `colores.exito` | `#5CF000` | Confirmaciones, "Abierto" | 13,6:1 |
| `colores.error` | `#FF6B6B` | Errores | 7,4:1 sobre fondo |
| `colores.aviso` | `#FFC857` | Avisos, datos por confirmar | 13,4:1 sobre fondo |

Reglas de color:

- Texto sobre `primario` o `acento`: siempre `tinta`. Nunca blanco pequeño sobre morado (3,4:1).
- `acento` nunca es fondo de áreas grandes; solo puntos, subrayados, chips activos y un dato.
- `exito`, `error` y `aviso` son **semánticos**: solo para estado, y siempre con texto y un símbolo (✓, ✕, !).
- Solo modo oscuro. No hay modo claro.

### 2.2 Espacio

Escala de 4: `espacio.xs` 4 · `espacio.s` 8 · `espacio.m` 12 · `espacio.l` 16 · `espacio.xl` 24 · `espacio.xxl` 32 · `espacio.grande` 48.

- Margen lateral de pantalla: `l` (16). Relleno de tarjeta: `l` (16).
- Separación entre filas de una lista: `m` (12). Entre secciones: `xl` (24).

### 2.3 Radio

`radio.ninguno` **0** en botones, campos, tarjetas y chips (esquinas rectas). Excepciones únicas: círculos de avatar y de cifra, y puntos indicadores (`radio.circulo` 999).

### 2.4 Texto

Big Shoulders Display 900 (títulos y números) y Sora 400/600 (todo lo demás). Big Shoulders nunca por debajo de 24 y nunca en párrafos.

| Token | Tamaño / interlineado | Fuente y peso | Uso |
| --- | --- | --- | --- |
| `texto.tituloGrande` | 40 / 0,9 | Big Shoulders 900, mayúsculas | Título de pantalla de impacto (splash, cuenta regresiva) |
| `texto.titulo` | 28 / 0,95 | Big Shoulders 900, mayúsculas | Título de pantalla, uno por pantalla |
| `texto.hora` | 24 / 1 | Big Shoulders 900, cifras tabulares | Hora de una actividad |
| `texto.encabezado` | 17 / 1,3 | Sora 600 | Título de tarjeta |
| `texto.cuerpo` | 15 / 1,5 | Sora 400 | Texto general y campos |
| `texto.nota` | 13 / 1,5 | Sora 400, color `textoSuave` | Lugar, ayudas, fuente de un dato |
| `texto.etiqueta` | 12 / 1,2 | Sora 600, mayúsculas, espaciado 0,2 em | Kicker y categorías |
| `texto.pestana` | 11 / 1 | Sora 600 | Etiqueta de la barra inferior |

Horas en formato de 24 horas (`09:00`); días con nombre corto (`Vie 19`). El texto de Sora respeta el tamaño de fuente del sistema; Big Shoulders puede crecer hasta 1,3×.

### 2.5 Toque

`toque.minimo` **44**: alto mínimo de botones, pestañas y filas tocables (en Android el control mide 48).

## 3. Componentes

Todos vivirán en `src/components/`, con props en español y estilos que usan solo tokens. Sin librerías de UI; los íconos son de línea, trazo 2,4, puntas redondas.

### `Boton`
- Props: `texto`, `alPresionar`, `variante` (`'primario' | 'secundario' | 'enlace'`), `deshabilitado?`, `cargando?`.
- Primario: fondo `primario`, texto `tinta`. Secundario: contorno de 2 `primario`, texto `primario`. Enlace: texto Big Shoulders con subrayado de 4 `acento`.
- Alto mínimo `toque.minimo`, `accessibilityRole="button"`. Esquinas rectas.

### `CampoTexto`
- Props: `etiqueta`, `valor`, `alCambiar`, `error?`, `ayuda?`.
- Etiqueta arriba (`texto.etiqueta`), borde de 2 `bordeControl` sobre `superficie`; con error, borde y mensaje en `error` con "✕".

### `BarraPestanas`
- Ocho destinos en dos filas para móvil: Agenda, Retos, Mapa, Anuncios, Pase, Perfil, Auspiciantes y Mentores. En pantallas anchas aparecen en la barra lateral. Las iniciales del encabezado también abren Perfil.
- Activa: ícono y texto en `texto`, con un punto de 6 `acento` encima. Inactivas: `textoSuave`. Cada pestaña mide al menos 44.

### `EncabezadoPantalla`
- Props: `etiqueta` (kicker en `primario`), `titulo`, `alVolver?`.
- A la derecha, un círculo con las iniciales que abre el Perfil.

### `TarjetaActividad`
- Props: `hora`, `titulo`, `lugar`, `estado` (`'pasada' | 'ahora' | 'proxima'`).
- Hora (`texto.hora`) a la izquierda; título y lugar a la derecha, separada de la siguiente por una línea `borde`.
- `ahora`: hora en `acento` y texto "● EN CURSO". `pasada`: todo en `textoSuave`.

### `TarjetaReto`
- Props: `numero`, `titulo`, `categorias`, `estado` (`'abierto' | 'cerrado'`).
- Kicker "RETO 02" en `primario`, título en `texto.titulo`, chips de categoría y chip de estado con punto `acento` si está abierto.

### `TarjetaAnuncio`
- Props: `titulo`, `mensaje`, `hora`, `urgente`.
- Urgente: borde izquierdo de 6 `acento`, etiqueta "! URGENTE" y, como única tarjeta señal, puede llevar fondo `primario` con texto `tinta`. Normal: fondo `superficie` con borde `borde`.

### `TarjetaAliado`
- Variante auspiciante: logo en blanco sobre `superficie`, nivel (Presentador, Aliado). Variante mentor: círculo `primarioProfundo` con iniciales, nombre y especialidad.

### `EstadoPantalla`
- Props: `tipo` (`'cargando' | 'vacio' | 'error'`), `mensaje`, `accion?`.
- Cargando y vacío: Nooby (`nooby-cargando.gif`) sobre `fondo` + mensaje. Error: "✕" en `error`, mensaje y `Boton` "Reintentar".

## 4. Pantallas

| Pantalla | Componentes |
| --- | --- |
| Splash | Logo y Nooby centrados sobre `fondo` con brillo radial morado, sin texto adicional |
| Registro | Selección de reto, `CampoTexto` para nombre, correo, teléfono y contraseña, y `Boton` «Crear cuenta». Nombre, correo y teléfono son los datos solicitados en el PRD. La contraseña y la elección de reto corresponden al prototipo. |
| Inicio de sesión | `CampoTexto` para correo y contraseña, `Boton` «Entrar» y acceso a «Crear cuenta». Google figura en el PRD y queda pendiente en el prototipo. |
| Agenda | `EncabezadoPantalla` · selector de día (chips) · lista de `TarjetaActividad` con la actividad en curso resaltada |
| Retos | `EncabezadoPantalla` · lista de `TarjetaReto` · detalle con `Boton` primario |
| Mapa | `EncabezadoPantalla` · mapa interactivo · leyenda con chips |
| Auspiciantes y Mentores | Pantallas separadas con `EncabezadoPantalla`, fichas publicadas y un estado vacío con Nooby cuando todavía no hay fichas. Cada sección tiene su formulario de publicación y edición en el panel. |
| Anuncios | `EncabezadoPantalla` · lista de `TarjetaAnuncio`, urgentes primero |
| Perfil | `EncabezadoPantalla` · nombre y datos de la persona · `Boton` enlace "Cerrar sesión" |

Toda pantalla usa `colores.fondo`, margen lateral 16 y área segura arriba y abajo. Los estados de carga, vacío y error usan `EstadoPantalla`.

## 5. Logo y Nooby

- Se usan los archivos de `docs/diseno/marca/` sin modificar: ni recolorear, ni deformar, ni redibujar, ni aplicar filtros.
- El logo va solo sobre fondo oscuro (`fondo`, `superficie` o foto con grado morado). Ancho mínimo 96. Área de protección: la altura del "2" en todos los lados.
- Nooby se muestra desde 108 de ancho hasta 216 (su tamaño original); no se amplía más. Deja 16 de espacio libre alrededor.
- Nooby aparece en el splash, en carga y en vacíos; nunca sobre texto ni como decoración de tarjetas.

## 6. Voz y textos

- Tuteo, frases cortas, verbo primero, con datos: "Ve a la sala 3."
- Títulos de máximo 10 palabras. Primero el número, luego lo que significa.
- Un error dice qué pasó y qué hacer: "No pudimos cargar la agenda. Revisa tu conexión y reintenta."
- Los vacíos acompañan: "Todavía no hay anuncios. Te avisamos apenas haya uno."
- Botones con la acción exacta: "Entrar", "Ver el reto". Nunca "Aceptar". Fechas: "19–21 de febrero de 2027".

## 7. Accesibilidad

- Contraste mínimo 4,5:1 para texto y 3:1 para bordes de controles; la tabla de colores ya lo cumple.
- Todo control tiene `accessibilityRole` y una etiqueta que se entiende sin ver la pantalla.
- "En curso", "Urgente", "Abierto" y los errores se dicen con texto y símbolo, no solo con color.
- Con "reducir movimiento" activado, todo aparece sin animación.

## 8. Sí y no

| Sí | No |
| --- | --- |
| Una tarjeta morada por pantalla, con texto `tinta` | Varias tarjetas moradas compitiendo |
| Lima para un solo dato ("● EN CURSO") | Lima como fondo de áreas grandes |
| Esquinas rectas en botones y tarjetas | Esquinas redondeadas |
| Big Shoulders desde 24, solo en títulos y números | Big Shoulders en párrafos o por debajo de 24 |
| Nooby en el splash y en los vacíos | Nooby decorando tarjetas o tapando datos |
| Bordes de 2 y fondos planos | Sombras en superficies, degradados de relleno o fondos claros |
| Reutilizar `Boton` y las tarjetas | Un `Pressable` con estilos nuevos en cada pantalla |

## 9. Decisiones pendientes

- Etiqueta de pestaña en 11 (el brandboard usa 10): confirmar con el cliente.
- El acceso sin conexión sería deseable, pero no es requisito de la primera versión (PRD, P5). El mapa usa el plano numerado; el equipo define qué muestra cada punto y falta confirmar el apoyo a lectores de pantalla (PRD, P10 y P17).
- Fuentes incrustadas en Expo: se cargarán con `expo-font` desde los .woff2 del cliente o Google Fonts.

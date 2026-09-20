# DESIGN.md — DX_SESSION_OS

**Biblia de marca de `webdx`.** Describe el lenguaje visual completo para poder reproducirlo
fuera de esta app — en slides, en otro repo, o por otro agente — sin tener que leer el código.

Los valores no son propuestas: están extraídos de `src/components/cfp-terminal.tsx`,
`src/components/qr-creator.tsx` e `src/index.css`. Los tokens ejecutables viven en
[`design/tokens.css`](design/tokens.css) y [`design/tokens.json`](design/tokens.json);
[`design/slide-template.html`](design/slide-template.html) los demuestra aplicados.

> Convención de idioma: prosa en español, jerga técnica en inglés. *Scanline*, *glow*, *kicker*,
> *accent*, *elevation*. No se traducen.

---

## 1. Identidad

> **Un sistema operativo de terminal de los ochenta que resultó ser una app web moderna.**

No es "tema oscuro con verde". Es una ficción sostenida: cada superficie se presenta como un
producto de software con nombre de sistema, versión semántica y barra de estado. El usuario no
está en una página — está *conectado* a algo.

Las tres encarnaciones existentes muestran el patrón:

| Superficie | Nombre de sistema | Versión | Detalle de ficción |
| :-- | :-- | :-- | :-- |
| Terminal de CFP | `DX_SESSION_OS` | `v1.0.4` | `ssh cfp@dx.internal` en el title bar |
| Generador de QR | `QR_SHARE_OS` | `v1.0.0` | "Transmission locked", "payload" |
| Ventana | `DX_SESSION_CFP` | — | Semáforo macOS + status bar |

**Reglas de la ficción:**

- Todo sistema tiene **nombre en `SCREAMING_SNAKE`** y **semver visible**.
- Toda pantalla tiene **status bar persistente** abajo: identidad a la izquierda, estado a la derecha.
- Los estados se reportan como una build: `[OK]`, `Compiling...`, `BUILD SUCCESSFUL ✓`.
- Nunca se rompe el personaje. Un error es `error`, no "¡Ups!".

### Logo

Cuadrado negro con radio ≈15% del lado. Dentro, `_DX` en verde fósforo, oblicuo, peso alto.
El **underscore inicial es un cursor de prompt**, no un adorno tipográfico: es la firma que
conecta el logo con la terminal. Sobre fondos claros, el cuadrado negro se mantiene — el logo
nunca se invierte a verde-sobre-blanco.

---

## 2. Color

### 2.1 Elevation ramp

Los cuatro negros **no son variantes del mismo token**. Son niveles de profundidad, y usarlos
indistintamente aplana la interfaz:

| Token | Valor | Rol |
| :-- | :-- | :-- |
| `--dx-void` | `#050505` | Página. El vacío sobre el que flota todo. |
| `--dx-panel` | `#0a0a0a` | Ventana de terminal, cards. Primer nivel de elevación. |
| `--dx-chrome` | `#111111` | Title bar y status bar. El marco del sistema. |
| `--dx-surface-alt` | `#161616` | Superficie elevada *dentro* de un panel. |

Dos negros extra existen solo como paradas de gradiente: `#030303` (`--dx-abyss`) y `#071108`
(`--dx-void-green`, negro con tinte verde — el detalle que hace que el fondo se sienta irradiado
por el fósforo en lugar de simplemente oscuro).

### 2.2 Accent

| Token | Valor | Uso |
| :-- | :-- | :-- |
| `--dx-accent` | `#00FF41` | Verde fósforo. **El color de la marca.** |
| `--dx-accent-alt` | `#FFB000` | Ámbar de terminal vintage. Segundo acento y `warn`. |
| `--dx-on-accent` | `#041106` | Texto sobre fill accent. **Nunca `#000`** — es un negro con verde dentro. |

### 2.3 La escalera de alpha — la regla más importante de la marca

Si solo se replica una cosa de este documento, que sea esta.

**El accent casi nunca se usa a opacidad plena.** Solo cuatro elementos lo merecen: texto de
acento, el prompt `❯`, el cursor `█` y el fill del botón primario. **Todo lo demás — cada borde,
cada fondo, cada glow — es accent entre 2% y 13%.**

Eso es lo que produce la sensación de fósforo irradiando desde dentro del negro, en vez de verde
pintado encima. Un borde verde a 100% mata la ilusión instantáneamente.

| Sufijo | Alpha | Token | Uso canónico en el código |
| :-- | --: | :-- | :-- |
| `06` | 2.4% | `--dx-accent-06` | Glow interno (`inset`) |
| `08` | 3.1% | `--dx-accent-08` | Fondo de status bar · scan sweep · capa externa del glow |
| `0a` | 3.9% | `--dx-accent-0a` | Borde superior del input |
| `0c` | 4.7% | `--dx-accent-0c` | Fondo de chip en reposo |
| `11` | 6.7% | `--dx-accent-11` | Borde de status bar |
| `15` | 8.2% | `--dx-accent-15` | Borde inferior del title bar · capa cercana del glow |
| `18` | 9.4% | `--dx-accent-18` | Fill de badge (canvas) |
| `1a` | 10.2% | `--dx-accent-1a` | Fondo de chip en hover |
| `22` | 13.3% | `--dx-accent-22` | **Borde de la ventana de terminal** |
| `33` | 20.0% | `--dx-accent-33` | Scrollbar · regla vertical de cita |
| `44` | 26.7% | `--dx-accent-44` | Borde de badge · marco del card |
| `55` | 33.3% | `--dx-accent-55` | Scrollbar en hover |
| `66` | 40.0% | `--dx-accent-66` | Borde de chip en hover |
| `99` | 60.0% | `--dx-accent-99` | Label secundario sobre negro |

Nótese la densidad del rango bajo: **nueve de los catorce escalones viven por debajo del 14%.**
La escalera no es lineal a propósito.

### 2.4 Colores semánticos de línea

Del `styleMap` de `TermLine`. `error`, `success` e `info` vienen de la paleta **Dracula** — esa
es la herencia real del proyecto, conviene nombrarla en vez de reinventar equivalentes:

| Estilo | Token | Valor | Origen |
| :-- | :-- | :-- | :-- |
| `accent` | `--dx-accent` | `#00FF41` | Marca |
| `warn` | `--dx-warn` | `#FFB000` | Marca |
| `error` | `--dx-error` | `#ff5555` | Dracula red |
| `success` | `--dx-success` | `#50fa7b` | Dracula green |
| `info` | `--dx-info` | `#8be9fd` | Dracula cyan |
| `default` | `--dx-text` | `#ccc` | — |
| `muted` | `--dx-text-muted` | `#888` | — |
| `dim` | `--dx-text-dim` | `#666` | — |

Grises de chrome, por orden de desvanecimiento: `#555` (`--dx-text-faint`, labels del title bar),
`#444` (`--dx-text-ghost`, status bar y placeholders), `#333` (`--dx-border-subtle`, bordes de
control neutros).

Superficie de error en formularios: fondo `rgba(255,85,85,0.12)`, borde `rgba(255,85,85,0.28)`,
texto `#ff9a9a`. Obsérvese que sigue la misma lógica de alpha bajo que el accent.

### 2.5 Chrome de sistema

Semáforo macOS literal: `#ff5f57` / `#ffbd2e` / `#28c840`. Círculos de 10px, gap de 6px.
Badge cyan de canvas: `#00FFFF` (fill al `18`, borde al `44`).

### 2.6 Variante editorial

`qr-creator` introduce una capa de texto verde muy desaturado para superficies de lectura larga,
donde el `#ccc` de terminal resultaría frío:

`--dx-ed-text` `#e8ffe8` con su rampa de opacidad (78% / 72% / 64%), `--dx-ed-muted` `#7fa88a`,

> Ojo con el naming: los tokens se llaman `--dx-ed-text-80/-70/-60` pero valen
> **78% / 72% / 64%**. El sufijo es una etiqueta de escalón, no el alpha exacto.

panels en `rgba(10,14,10,0.92)` y fills de input en `rgba(255,255,255,0.03)`.

### 2.7 Sub-marca QR — la trampa

Los azules `#114b91` / `#0a3f7f` / `#1c63b4` **no son tokens core.** Son el color de producto de
la tarjeta de QR compartible, elegidos porque un QR verde sobre negro no escanea de forma fiable.

Viven aislados en `qr-subbrand`. Usarlos en cualquier otro contexto rompe la marca — es el error
más fácil de cometer al replicar desde el código, porque aparecen prominentemente en `QR_CONFIG`
junto a los tokens reales.

---

## 3. Tipografía

**Un solo stack mono:** `'Fira Code', 'JetBrains Mono', 'Cascadia Code', monospace`.

### 3.1 Dos escalas que conviven

Esto es una decisión, no un accidente. Las dos escalas hacen trabajos distintos y **nunca se
mezclan dentro del mismo bloque**:

**Escala terminal** — densa, funcional, leading amplio para que el output respire:

| Rol | Tamaño | Line-height | Letter-spacing |
| :-- | --: | --: | --: |
| Status bar | 10px | — | 0.5px |
| Title bar / chrome | 12px | — | 1px |
| Cuerpo de terminal | 13.5px | 1.7 | — |

**Escala editorial** — hero, leading apretado, tracking negativo:

| Rol | Tamaño | Line-height | Letter-spacing |
| :-- | --: | --: | --: |
| Hero | `clamp(34px, 5vw, 66px)` | 1.0 | **−0.05em** |
| Título | `clamp(28px, 4vw, 44px)` | 1.05 | — |
| Bajada | `clamp(15px, 2vw, 18px)` | 1.7 | — |

El **tracking negativo en el hero es esencial**: una mono a 66px con tracking normal se lee como
un ticker de aeropuerto. A −0.05em se compacta y adquiere peso editorial.

### 3.2 El kicker

12–13px, `UPPERCASE`, letter-spacing `0.12em` (estándar) o `0.18em` (versión ancha, para el
identificador de sistema). Coloreado en `--dx-accent` o `--dx-accent-alt`.

Es **el conector entre ambas escalas**: aparece encima de casi todo título y es lo que permite
que un hero de 66px conviva con un cuerpo de 13.5px sin que el salto se sienta roto.

### 3.3 Pesos

El código carga `400`, `700` y un peso medio, y solo declara `700` de forma explícita — todo lo
demás hereda `400`. Regla canónica:

| Peso | Uso |
| :-- | :-- |
| `400` | Cuerpo, output de terminal, chrome. Es el default de todo. |
| `600` | Títulos, kickers, labels de énfasis. |
| `700` | Hero, numerales, logotipo `_DX`. Solo display. |

> Los dos componentes cargan pesos medios distintos — `500` en `cfp-terminal`, `600` en
> `qr-creator`. **Canónico: `600`** (ver §8.7). Cargar los tres: `wght@400;600;700`.

### 3.4 La excepción no-mono

El label de la tarjeta de QR usa **Arial bold**. Deliberado: ese card se imprime, se proyecta y
se escanea desde lejos, y Fira Code pierde legibilidad a distancia. Es la única licencia.

---

## 4. Geometría y espaciado

### 4.1 Dos lenguajes de radio

**Regla: si tiene chrome de terminal → sharp. Si es superficie de contenido → soft.**

| Lenguaje | Valores | Aplicación |
| :-- | :-- | :-- |
| **Sharp** | 3px scrollbar · 4px chips y badges · 12px ventana | Todo lo que simula un sistema operativo |
| **Soft** | 14px botones · 16px inputs · 18px cards · 28px panels | Superficies editoriales y de lectura |

Mezclarlos dentro de un mismo componente es el fallo más visible al replicar.

### 4.2 Espaciado

Escala observada: **8 · 10 · 12 · 14 · 16 · 18 · 20 · 24 · 32**. No es una escala modular pura
(no hay ratio constante); es una escala de gaps pragmática. Al extender, preferir valores ya
presentes antes que interpolar nuevos.

### 4.3 Layout

| Medida | Valor |
| :-- | :-- |
| Terminal, ancho | 900px máx / 320px mín |
| Terminal, alto | `90vh`, máx 800px |
| Shell editorial | 1180px máx |
| Breakpoints | 920px · 768px · 640px · 480px |

La ventana de terminal es una **columna flex de cuatro filas**: title bar (`flex-shrink: 0`) /
body (`flex: 1`, `overflow-y: auto`) / input (`flex-shrink: 0`) / status bar (`flex-shrink: 0`).
Solo el body hace scroll — el chrome permanece clavado. Eso es lo que la hace leer como ventana
de aplicación y no como página.

---

## 5. Efectos — el recetario CRT

Cinco capas que se acumulan. Aplicadas juntas producen el efecto; aplicadas sueltas, no.

### 5.1 Scanlines

```css
/* ::before, inset:0, pointer-events:none, z-index:2 */
background: repeating-linear-gradient(
  0deg,
  rgba(0,0,0,.15) 0px, rgba(0,0,0,.15) 1px,
  transparent 1px, transparent 3px
);
```

Negro al 15%, 1px sí / 2px no. **Líneas oscuras sobre el contenido**, no líneas verdes: se simula
la máscara de apertura del tubo, no un láser.

### 5.2 Vignette

```css
/* ::after, inset:0, pointer-events:none */
background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,.4) 100%);
```

Transparente hasta el 60% del radio, luego cae a negro 40%. Curva el plano.

### 5.3 Phosphor glow

```css
box-shadow:
  0   0  80px -20px rgba(0,255,65,0.082),  /* halo cercano  */
  0   0 200px -40px rgba(0,255,65,0.031),  /* halo lejano   */
  inset 0 0 60px -30px rgba(0,255,65,0.024); /* sangrado interno */
```

Tres capas: cerca, lejos y dentro. El `inset` es el que hace que el panel parezca **emitir** luz
en lugar de estar iluminado. Los spreads negativos mantienen el halo pegado al borde.

### 5.4 Scan sweep

Barra de **4px** que recorre la ventana en **8s linear infinite**:

```css
background: linear-gradient(transparent, rgba(0,255,65,0.031), transparent);
animation: dx-scan 8s linear infinite; /* translateY(-100%) -> translateY(100%) */
```

Lento y casi invisible. Si se nota conscientemente, está mal calibrado.

### 5.5 Blink del cursor

```css
@keyframes dx-blink { 50% { opacity: 0; } }
animation: dx-blink 1s step-end infinite;
```

**`step-end` es obligatorio.** Un cursor que hace fade se lee como CSS moderno; uno que conmuta
en seco se lee como hardware. Es un detalle de un carácter y es de los que más aportan.

### 5.6 Micro-interacciones

| Elemento | Comportamiento |
| :-- | :-- |
| Boot de línea | `opacity 0→1` + `translateY(4px→0)`, 0.25s ease, escalonado por `delay` |
| Chip hover | `translateX(4px)` + salto de alpha `0c→1a` (fondo) y `33→66` (borde), 0.15s |
| Botón `:active` | `scale(.97)` global |
| Scrollbar | 6px, thumb en accent `33`, hover `55`, radio 3px |

### 5.7 Progress bar

Bloques Unicode, **nunca** un `<progress>`:

```
[███████████░░░░░░░░░░░░░░] 45%
```

25 caracteres de ancho (`█` llenos, `░` vacíos), pasos **10/25/40/55/70/85/95/100** a **120ms**.
Los pasos son irregulares a propósito — un progreso lineal se ve falso.

### 5.8 Variante suave (editorial)

Para superficies de lectura larga el CRT se atenúa:

```css
/* scanline blanco, más espaciado */
background: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px);
background-size: 100% 5px;
opacity: 0.06;

/* fondo base */
background:
  radial-gradient(circle at top, rgba(0,255,65,0.12), transparent 34%),
  linear-gradient(160deg, #030303 0%, #050505 45%, #071108 100%);
```

### 5.9 Accesibilidad

Scan sweep y blink son **puramente decorativos**: se apagan bajo `prefers-reduced-motion` sin
pérdida de información. Scanlines y vignette pueden quedarse (no se mueven), pero si se reduce
el contraste del texto por debajo de 4.5:1, se quitan. `tokens.css` ya trae el media query.

---

## 6. Voz y copy

### 6.1 Bilingüe por diseño

**La UI está en inglés. Los easter eggs y los mensajes de consola están en español.**

No es descuido: es la firma. El sistema se presenta en el idioma neutro del software, y rompe a
español cuando le habla de tú a tú a quien está hurgando —

> `👀 Sí, nombramos nuestras variables así a propósito.`
> `// FIXME: El dev que lee esto aún no ha hecho submit.`

**Preservar esta división al replicar.** No traducir la UI ni anglificar los eggs.

### 6.2 Registro

- **Imperativos de línea de comandos** para los prompts:
  *"SELECT YOUR WEAPON (Track):"* · *"DEFINE SESSION PARAMETERS (Format):"* · *"Please authenticate."*
- **Metáforas de build system** para los estados:
  *Compiling proposal...* · *BUILD SUCCESSFUL ✓* · *payload* · *transmission locked*
- **Humor seco de dev, nunca cruel.** El sistema se burla de sí mismo y de los rituales del oficio,
  jamás del usuario: *"node_modules: 847MB. Patience: 0MB."*
- **Autoconsciente de ser una terminal**: *"You're already in the console. We see you."*

### 6.3 Glifos canónicos

| Glifo | Rol |
| :-- | :-- |
| `❯` | Prompt |
| `█` | Cursor (y relleno de progress bar) |
| `░` | Vacío de progress bar |
| `[OK]` | Éxito en secuencia de boot |
| `●` | Indicador de estado en title bar |
| `✓` | Confirmación |
| `──  ──` | Regla de sección (canvas) |
| `[1]` | Índice de opción en chip |

### 6.4 Capitalización

`UPPERCASE` **solo** en prompts y kickers. Sentence case en todo el cuerpo. Los nombres de
sistema van en `SCREAMING_SNAKE`. Nunca Title Case.

---

## 7. Slides

El capítulo operativo. Agnóstico de herramienta: tokens + reglas de composición + medidas
absolutas, traducibles a HTML, Slidev, Reveal, Figma Slides o Keynote.

### 7.1 Canvas

| Medida | Valor |
| :-- | --: |
| Canvas | 1920 × 1080 (16:9) |
| Margen seguro | 96px |
| Columna de contenido | 1728px |
| Grid de dos columnas | 848px + 32px gap + 848px |

**Si se escala el deck, se escala el contenedor — nunca los tokens.** Todo se define contra el
canvas completo y se aplica un `transform: scale()` al conjunto.

### 7.2 Escala tipográfica de slide

`clamp()` no existe fuera de CSS, así que la escala editorial se congela en px:

| Token | px | Rol | Leading | Tracking |
| :-- | --: | :-- | --: | --: |
| `--dx-s-numeral` | 200 | Numeral de divisor de sección | 0.9 | −0.05em |
| `--dx-s-boot` | 140 | Logotipo / ASCII de apertura | 1.0 | −0.04em |
| `--dx-s-hero` | 112 | Título de portada | 1.0 | −0.05em |
| `--dx-s-title` | 72 | Título de slide interior | 1.05 | −0.03em |
| `--dx-s-lead` | 36 | Subtítulo / bajada | 1.5 | — |
| `--dx-s-body` | 28 | Cuerpo | 1.6 | — |
| `--dx-s-code` | 26 | Bloque de código | 1.6 | — |
| `--dx-s-term` | 24 | Output de terminal | 1.7 | — |
| `--dx-s-kicker` | 20 | Eyebrow | 1.2 | +0.18em |
| `--dx-s-caption` | 18 | Status bar del deck, pies | 1.4 | +0.05em |

Ritmo vertical: `24px` entre hermanos, `40px` entre kicker y título, `64px` entre bloques mayores.

> **Piso de legibilidad:** 24px sobre 1080 ≈ 2.2% de la altura. Por debajo de eso no se lee desde
> el fondo de una sala. El output de terminal es el elemento más pequeño admisible; nunca bajar de
> `--dx-s-term`.

### 7.3 Chrome persistente del deck

Cada slide (salvo Boot y Portada) lleva **status bar inferior**, calcada de la ventana de terminal:

```
  DX_SESSION_OS · v1.0.4                    ███████░░░░░░░░  slide 07/24
```

- Altura 56px, fondo `--dx-accent-08`, borde superior `--dx-accent-11`.
- Texto a 18px en `--dx-text-ghost` (`#444`), tracking `0.05em`.
- **El progreso usa bloques `█░`, no una barra.** Es el detalle que mantiene la ficción.

### 7.4 Los diez tipos de slide

**1 · Boot** — apertura del deck
Fondo `--dx-void` puro, sin chrome. Logo `_DX` o ASCII centrado a `--dx-s-boot`. Debajo, la
secuencia de arranque a `--dx-s-term` en `--dx-text-dim`, con los `[OK]` en `--dx-success`,
revelada línea a línea con el escalonado de 0.25s. Scan sweep activo. Es el único slide que
puede tardar en "cargar" — esa espera es el gancho.

**2 · Portada / Hero**
Kicker en `--dx-accent` arriba (`NOMBRE_DEL_SISTEMA · v1.0.0`), 40px de aire, título a
`--dx-s-hero` con tracking −0.05em en `--dx-text`. Bajada opcional a `--dx-s-lead` en
`--dx-ed-text-70`. Fondo editorial con glow radial superior — la receta exacta está en §5.8.
Alineado a la izquierda contra el margen de 96px —
**nunca centrado**: el centrado rompe la lógica de terminal.

**3 · Divisor de sección**
El más gráfico. Numeral gigante a `--dx-s-numeral` en `--dx-accent-33` (no a opacidad plena),
con el título de sección a `--dx-s-title` superpuesto o adyacente en blanco. Scanlines al máximo.
Sin status bar — marca la respiración entre actos.

**4 · Demo de terminal**
El chrome CRT completo como contenedor: semáforo, title bar con `ssh user@host`, body, status bar.
Ancho 1440px centrado, radio `--dx-r-window` (12px), borde `--dx-accent-22`, `--dx-glow` aplicado.
El output a `--dx-s-term` con los colores semánticos del §2.4. Es el slide insignia del sistema.

**5 · Bullets**
**No hay viñetas.** Cada punto es un chip: prefijo `[1]` en `--dx-accent` al 50% de opacidad,
texto en `--dx-text`, fondo `--dx-accent-0c`, borde `--dx-accent-33`, radio 4px, padding 20/28px.
Apilados con 24px de gap, alineados a la izquierda, ancho ajustado al contenido (no al 100%).
Máximo cinco por slide.

**6 · Código**
Mono a `--dx-s-code`. Números de línea en `--dx-accent` al 40% (`--dx-accent-66`). Fondo
`--dx-panel` con borde `--dx-accent-22`, radio 12px, padding 48px. Resaltado de línea: fondo
`--dx-accent-0c` a todo el ancho. Sin syntax highlighting multicolor — el código va en
`--dx-text` con los identificadores clave en `--dx-accent`. Más de 12 líneas no cabe legible.

**7 · Stat / métrica**
Número a `--dx-s-numeral` en `--dx-accent`, label debajo a `--dx-s-kicker` en `--dx-text-muted`
uppercase con tracking 0.18em. Hasta tres por slide en grid horizontal. El número es el único
elemento de todo el sistema que usa accent a opacidad plena en gran tamaño — por eso funciona.

**8 · Cita**
Regla vertical de 2px en `--dx-accent-33` a la izquierda (espeja el tratamiento del abstract en
el canvas del export card), texto a `--dx-s-lead` en `--dx-ed-text` con comillas rectas `"`,
atribución debajo a `--dx-s-body` en `--dx-text-muted` precedida de `—`.

**9 · Comparación**
Dos panels en grid 848+32+848. Cada uno: fondo `--dx-ed-panel`, borde `--dx-accent-22`, radio
`--dx-r-soft-xl` (28px), padding 48px. Kicker propio arriba de cada panel — uno en `--dx-accent`,
el otro en `--dx-accent-alt`, para que el contraste sea de color y no de peso.

**10 · Cierre / QR**
La tarjeta azul del share-card: fondo `--dx-qr-blue` (`#114b91`), QR sobre blanco con radio 14px
e inner padding, label debajo en Arial bold blanco. **Es el único slide donde entra el azul** —
y la única concesión no-mono. Tamaño mínimo del QR en proyección: 480×480px.

### 7.5 Reglas transversales

- **Alineación izquierda por defecto.** El centrado se reserva a Boot, Divisor y Cierre.
- **Un solo mensaje por slide.** La escala está calibrada para eso; meter dos obliga a bajar de
  `--dx-s-term` y se pierde la sala.
- **El accent se gana.** Por slide: máximo un elemento en accent pleno. Todo lo demás, en la
  escalera de alpha.
- **Los efectos CRT van en el contenedor del slide, no en los elementos.** Scanlines y vignette
  como pseudo-elementos del slide completo, `pointer-events: none`, por encima del contenido.

### 7.6 Tabla de traducción por herramienta

| Concepto | CSS / HTML | Slidev / Reveal | Figma Slides / Keynote |
| :-- | :-- | :-- | :-- |
| Canvas | `1920×1080` + `transform: scale()` | `canvasWidth: 1920` | Tamaño de diapositiva 1920×1080 px |
| Tokens de color | `var(--dx-*)` de `tokens.css` | Mismo archivo vía `style.css` del tema | Estilos de color locales, importados de `tokens.json` |
| Escala tipográfica | `var(--dx-s-*)` | Clases de utilidad del tema | Estilos de texto nombrados (`s-hero`, `s-title`…) |
| Tipos de slide | Clases `.dx-slide--hero` etc. | `layout: hero` en frontmatter | Plantillas de diapositiva (masters) |
| Scanlines | `::before` con `repeating-linear-gradient` | Igual, en el layout del tema | Rectángulo con relleno de patrón al 15%, bloqueado en el master |
| Vignette | `::after` con `radial-gradient` | Igual | Elipse con relleno degradado radial, modo multiplicar |
| Glow | `box-shadow` de 3 capas | Igual | Tres sombras exteriores + una interior en el panel |
| Scan sweep | `@keyframes dx-scan` | Igual | Omitir (o animación de build en bucle) |
| Progress bar | Caracteres `█░` | Componente del tema | Campo de texto con `█░` + número de diapositiva |
| Blink del cursor | `@keyframes` + `step-end` | Igual | Omitir — o dos builds alternando opacidad |

Para Figma/Keynote, `tokens.json` se importa con Style Dictionary o con un plugin de tokens; los
efectos animados se degradan a estáticos sin que la identidad se resienta (los estáticos —
scanlines, vignette, glow — son los que cargan el peso visual).

---

## 8. Deuda y resoluciones canónicas

El código diverge de sí mismo en varios puntos. Esta sección **fija el valor correcto**. Son
observaciones documentadas; ningún archivo existente fue modificado al escribir esta biblia.

**8.1 · Dos backgrounds** — `#050505` (`index.css` body, shell de `qr-creator`) vs `#0a0a0a`
(`CFP_CONFIG.background`, panel de la terminal).
→ **No es un conflicto: es un elevation ramp.** `#050505` es la página, `#0a0a0a` el panel. Ya
resuelto en §2.1. Ambos son canónicos, en sus roles.

**8.2 · `muted` tiene tres valores** — `CFP_CONFIG.event.branding.muted` declara `#333333`, pero
**ese valor no se usa en ninguna parte**: `TermLine` mapea `muted` a `#888`, y `QR_CONFIG.muted`
es `#7fa88a`.
→ Canónico: **`#888`** es `--dx-text-muted`. `#333333` se renombra a `--dx-border-subtle` (que es
su uso real en los controles). `#7fa88a` se scopea como `--dx-ed-muted`, solo editorial.

**8.3 · El manifest contradice la marca** — `public/site.webmanifest` declara
`"theme_color": "#ffffff"` y `"background_color": "#ffffff"`. En una marca black-first eso
produce un flash blanco al instalar la PWA y una barra de sistema blanca en Android.
→ Corrección recomendada: `"background_color": "#050505"`, `"theme_color": "#00FF41"`.

**8.4 · `index.css` es mayormente boilerplate de Vite** — conserva el azul de links `#646cff`
/ `#535bf2` / `#747bff`, el `background-color: #242424` del `:root`, los botones `#1a1a1a` y un
bloque `@media (prefers-color-scheme: light)` que pinta fondo `#ffffff` y texto `#213547`.
Nada de eso pertenece a la marca; el light mode la contradice frontalmente. Solo sobrevive la
línea que importa: `body { background-color: #050505 }`.
→ Deuda. Ninguno de esos valores entró en los tokens.

**8.5 · Fuentes con `@import` dentro de `<style>` inyectado** — el `@import` de Google Fonts está
duplicado en `cfp-terminal.tsx` y `qr-creator.tsx`, dentro de etiquetas `<style>` en el JSX. Es
render-blocking y se evalúa dos veces.
→ Deuda. Debería ser un `<link rel="preconnect">` + `<link>` en `index.html`, o self-hosting.

**8.6 · Sin fuente única de tokens** — las dos paletas viven en objetos TS independientes
(`CFP_CONFIG.event.branding` y `QR_CONFIG`) que ya divergieron.
→ `design/tokens.css` y `design/tokens.json` son ahora esa fuente. La ruta de convergencia sería
consumir las custom properties desde los componentes en lugar de literales en JS.

**8.7 · Los dos componentes cargan pesos de fuente distintos** — `cfp-terminal.tsx` pide
`wght@400;500;700` y `qr-creator.tsx` pide `wght@400;600;700`. Ninguno de los dos usa el peso
medio de forma explícita, así que hoy la divergencia es invisible — pero en cuanto alguien aplique
`font-weight: 600` en el primer componente, caerá a un sintético.
→ Canónico: **`wght@400;600;700`** (§3.3).

**8.8 · La escalera de alpha es implícita** — se construye por concatenación de strings
(`` `${accent}22` ``), lo que funciona solo porque el accent es hex de 6 dígitos. Frágil ante
cualquier cambio a `rgb()` o a un color con alpha.
→ `tokens.css` la materializa como catorce vars nombradas.

---

## Cómo usar esta biblia

1. **Para construir slides:** §7 es autosuficiente. Importar `design/tokens.css`, abrir
   `design/slide-template.html` como referencia viva y partir del tipo de slide más cercano.
2. **Para replicar la marca en otro producto:** §2.3 (escalera de alpha), §5 (recetario CRT) y
   §6 (voz) son lo irreductible. Sin esos tres, es solo una UI oscura con verde.
3. **Para extender el sistema:** añadir el token a `design/tokens.css` primero, regenerar
   `tokens.json`, y documentar el porqué aquí. Un token sin entrada en esta biblia es deuda desde
   el día uno.

---

*Extraído de `felipe-parra/webdx` · Autor de la marca: Felipe Parra*

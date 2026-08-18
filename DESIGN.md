---
name: "Investigación y Sistema de CTeI"
description: "Observatorio editorial para recorrer relaciones, actores y circulación del conocimiento."
colors:
  ink: "#082a33"
  ink-deep: "#041d24"
  ink-soft: "#31535a"
  paper: "#fbfcf8"
  paper-muted: "#f0f3ee"
  line: "#ccd6d0"
  line-dark: "#31545a"
  accent: "#bdd631"
  accent-deep: "#596a00"
  accent-deep-print: "#6e8200"
  accent-hover: "#d2e65b"
  aqua: "#65c9be"
  white: "#ffffff"
  stage-mist: "#dce4df"
  rail-petrol: "#092d36"
  notice: "#e9efcf"
  notice-line: "#bac88b"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6.7vw, 5.2rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.7rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "normal"
  lead:
    fontFamily: "Libre Franklin, Segoe UI, sans-serif"
    fontSize: "clamp(1.08rem, 2vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.58
    letterSpacing: "normal"
  body:
    fontFamily: "Libre Franklin, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 700
    letterSpacing: "0.09em"
rounded:
  compact: "3px"
  full: "50%"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "2.5rem"
  page-inline: "clamp(1.5rem, 8vw, 6rem)"
  page-top: "clamp(2rem, 7vw, 5.5rem)"
components:
  download-action:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.compact}"
    padding: "0.6rem 1rem"
    height: "2.75rem"
  download-action-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.ink-deep}"
  inline-action:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink-deep}"
    typography: "{typography.title}"
    rounded: "{rounded.compact}"
    padding: "0.65rem 1rem"
    height: "2.7rem"
  chapter-link:
    backgroundColor: "transparent"
    textColor: "#a9c0bd"
    padding: "0.72rem 1.5rem"
    width: "100%"
  chapter-link-current:
    backgroundColor: "rgba(101, 201, 190, 0.12)"
    textColor: "{colors.white}"
  page-selector:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.compact}"
    padding: "0.25rem 2rem 0.25rem 0.6rem"
    height: "2.25rem"
  document-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "clamp(2rem, 7vw, 5.5rem) clamp(1.5rem, 8vw, 6rem) 4rem"
    width: "54rem"
  next-chapter:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.compact}"
    padding: "0.85rem 1rem"
  hotspot:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.full}"
    size: "2.3rem"
  notice:
    backgroundColor: "{colors.notice}"
    textColor: "{colors.ink}"
    padding: "1.1rem 1.25rem"
---

# Design System: Investigación y Sistema de CTeI

## Overview

**Creative North Star: "El Observatorio de Circulación del Conocimiento"**

La interfaz implementa una mesa editorial azul petróleo donde una hoja académica se convierte en instrumento de observación. El documento no flota como una tarjeta genérica: tiene lomo, numeración, retícula cartográfica, controles de archivo y marcas de progreso que hacen visible un recorrido entre relaciones. La dirección registrada en el contrato visual es la 7, seed `f92c24e2`.

El mundo combina la disciplina de una publicación institucional con señales activas de laboratorio. El papel frío concentra la lectura; el petróleo sostiene la navegación y la portada; la lima marca acciones, posición y nodos; el aqua dibuja conexiones y jerarquías auxiliares. La densidad es académica, pero el avance por páginas, los mapas y las capas de análisis evitan la lectura pasiva.

La versión web y el PDF son dos expresiones del mismo artefacto. La primera añade navegación, estados y capas modales; la segunda conserva la secuencia, la hoja A4, el lomo, las tablas y los suplementos sin simular interactividad.

**Key Characteristics:**
- Hoja documental dominante sobre una mesa fría con retícula de 32px.
- Lomo tricolor como firma persistente de continuidad y orientación.
- Tipografía grotesca de alto contraste de escala, no de ornamento.
- Lima reservada para avance, foco, selección y puntos activables.
- Relaciones representadas mediante líneas, círculos, secuencias y tablas.
- Equivalencia material entre lectura interactiva y salida A4.

## Colors

La paleta es fría, institucional y de alto contraste; la lima introduce energía únicamente donde el lector debe orientarse o actuar.

### Primary
- **Tinta Petróleo** (token `colors.ink`): títulos, portada, botones de continuidad, centros de mapas y texto estructural.
- **Petróleo Profundo** (token `colors.ink-deep`): fondo exterior, cabecera y contraste máximo detrás del papel.
- **Lima de Investigación** (token `colors.accent`): acciones principales, progreso, numeración, selección, nodos y lomo.
- **Lima de Lectura** (tokens `colors.accent-deep` y `colors.accent-deep-print`): texto y marcadores sobre fondos claros; la salida impresa usa su variante propia.

### Secondary
- **Aqua Cartográfico** (token `colors.aqua`): líneas de red, rótulos auxiliares, bordes sobre petróleo y acentos del lomo.

### Neutral
- **Papel Frío** (token `colors.paper`): superficie principal de lectura y fondo de diálogos.
- **Papel de Ficha** (token `colors.paper-muted`): piezas breves dentro de flujos y mapas traducidos a impresión.
- **Niebla de Mesa** (token `colors.stage-mist`): plano de trabajo alrededor de la hoja.
- **Petróleo de Índice** (token `colors.rail-petrol`): carril lateral de capítulos.
- **Tinta Suave** (token `colors.ink-soft`): cuerpo secundario, instrucciones y metadatos.
- **Línea de Archivo** (tokens `colors.line` y `colors.line-dark`): divisores claros y oscuros.
- **Blanco Institucional** (token `colors.white`): marca y texto sobre superficies petróleo.
- **Aviso de Campo** (tokens `colors.notice` y `colors.notice-line`): llamadas informativas no destructivas.

**The Signal, Not Decoration Rule.** La lima identifica avance, acción, selección o estructura; no se usa como relleno ambiental amplio salvo en el lomo de portada.

**The Cold Paper Rule.** La lectura extensa ocurre sobre papel casi blanco o petróleo; la niebla y la retícula pertenecen al escenario, nunca detrás del cuerpo principal.

## Typography

**Display Font:** Archivo (with Arial Narrow and sans-serif fallback)  
**Body Font:** Libre Franklin (with Segoe UI and sans-serif fallback)  
**Label Font:** Archivo

**Character:** Archivo aporta la voz de catálogo científico: compacta, directa y capaz de sostener titulares muy grandes. Libre Franklin mantiene una lectura universitaria serena y abierta; la jerarquía surge del cambio de familia, escala, peso y espaciado, no de estilos decorativos.

### Hierarchy
- **Display** (token `typography.display`): título de portada; se limita a 12 caracteres aproximados por línea y usa balance de texto.
- **Headline** (token `typography.headline`): título principal de cada página; se limita a unas 19 unidades de carácter para preservar bloques contundentes.
- **Title** (token `typography.title`): subtítulos, nombres de componentes y énfasis estructural.
- **Lead** (token `typography.lead`): apertura conceptual de página, con longitud máxima observada de 59ch.
- **Body** (token `typography.body`): explicación continua, listas y contenido modal, con longitud máxima observada de 72ch.
- **Label** (token `typography.label`): sección, estado, estampas, numeración y microcopias; aparece en mayúsculas y con espaciado amplio.

**The Two-Voice Rule.** Archivo organiza y Libre Franklin explica; no intercambiar sus funciones en contenido nuevo.

**The Short Headline Rule.** Los titulares se mantienen en bloques estrechos y balanceados; no se estiran a todo el ancho de la hoja.

## Layout

En escritorio, el armazón usa una cabecera adhesiva de 4.75rem y un carril documental fijo de 18rem. El escenario restante centra una hoja de hasta 54rem con una altura mínima relacionada con el viewport. La barra de herramientas y los controles inferiores comparten exactamente ese ancho, de modo que el documento, no el chrome, gobierna la alineación.

La hoja usa márgenes internos fluidos (`spacing.page-top` y `spacing.page-inline`), cuerpo de hasta 72ch y aperturas de página generosas. La retícula del escenario es una cuadrícula de 32px que desaparece gradualmente hacia abajo. Las estructuras internas repiten dos columnas para conceptos y relaciones; los casos distribuyen una columna de rótulo y otra de explicación.

El lomo documental es una franja de 7px en escritorio y 5px en móvil. En páginas interiores se divide verticalmente en lima de 0–18%, aqua de 18–49% y petróleo de 49–100%; la portada lo convierte en una línea lima continua. En A4 pasa a 3mm y conserva las mismas proporciones. Esta firma debe acompañar toda superficie que represente una página del documento.

A 880px o menos desaparece el carril, aparece el índice modal de altura completa y la cabecera se reduce a marca y acciones. A 560px o menos la cabecera mide 4rem, los controles textuales se convierten en objetivos icónicos de 2.75rem, el selector ocupa el centro, las retículas internas pasan a una columna y la hoja usa márgenes compactos. El botón de continuidad ocupa todo el ancho. Los hotspots crecen a 2.75rem para mantener objetivos táctiles.

La versión impresa usa páginas A4 exactas de 210mm × 297mm, con relleno de 20mm/20mm/18mm/22mm. Los controles interactivos se eliminan; las capas de análisis se incorporan como suplementos y el mapa de actores se traduce a etiquetas legibles.

**The Document Spine Rule.** Toda página de lectura conserva el lomo; no aplicarlo a paneles de navegación, avisos o diálogos.

**The One Page Rule.** La interfaz muestra una sola página dominante por estado; el contenido nuevo se integra a la secuencia, no como un tablero paralelo.

## Elevation & Depth

El sistema es plano por defecto y usa bordes, contraste tonal y retícula para separar niveles. La elevación fuerte aparece únicamente cuando algo debe sentirse físicamente por encima de la mesa: la hoja, los diálogos y el toast comparten la sombra documental. Las acciones lima usan una sombra menor y coloreada, que aumenta al elevarse en hover. El backdrop modal oscurece y desenfoca el mundo sin reemplazar su color.

### Shadow Vocabulary
- **Documental** (`0 18px 52px rgba(0, 20, 25, .22), 0 3px 10px rgba(0, 20, 25, .12)`): hoja, diálogo y confirmación flotante.
- **Acción en reposo** (`0 8px 18px rgba(130, 153, 0, .18)`): acción lima dentro del papel.
- **Acción elevada** (`0 12px 24px rgba(130, 153, 0, .25)`): respuesta hover de la acción lima.
- **Backdrop modal** (`rgba(2, 17, 21, .72)` con blur de 4px): separación temporal de una capa de análisis.

**The Flat Archive Rule.** Listas, tablas, avisos y navegación se separan con líneas y tono; no reciben sombras.

## Shapes

La forma dominante es ortogonal y editorial. Los controles rectangulares usan una curva compacta de 3px (`rounded.compact`), apenas suficiente para distinguirlos del papel y de las reglas. La hoja, las tablas, los avisos y los diálogos mantienen esquinas rectas. Los círculos se reservan para nodos, pasos y órbitas: representan relaciones o posición, no decoración.

Los bordes son de 1px en pantalla y aproximadamente 0.3–0.6mm en impresión. Las líneas sólidas organizan contenido; las órbitas discontinuas del mapa señalan alcance y relación. El documento recorta su contenido para contener el lomo y la red de portada.

**The Meaningful Circle Rule.** Una forma circular debe ser un nodo, un paso numerado, un hotspot o una órbita del sistema.

## Components

### Buttons
- **Primary / Inline Action:** acción lima compacta, peso alto y texto petróleo; usa `components.inline-action`, se eleva 2px en hover y refuerza su sombra.
- **Download Action:** acción global en cabecera; usa `components.download-action`, aclara la lima y sube 1px en hover. En móvil conserva un objetivo de 2.75rem y oculta visualmente la etiqueta sin retirarla del DOM.
- **Next Chapter:** bloque petróleo de dos niveles, con rótulo aqua, título blanco y flecha lima; la flecha avanza 3px en hover y el conjunto reduce opacidad al deshabilitarse.
- **Text Navigation:** anterior y siguiente son controles transparentes; cambian de tinta suave a tinta principal y usan un gris atenuado cuando no están disponibles.
- **Focus:** todos los botones reciben un contorno lima de 3px con separación de 3px mediante `:focus-visible`.

### Chips
- **Knowledge Flow:** fichas rectangulares de papel atenuado, borde de archivo, texto pequeño seminegrita y flechas en lima profunda. Son etiquetas relacionales, no filtros seleccionables.

### Cards / Containers
- **Document Sheet:** superficie sin radio, papel frío, ancho máximo de 54rem, lomo persistente y sombra documental.
- **Concept Grid / Case Table:** contenedores sin sombra ni radio; sus celdas se construyen con líneas de archivo y jerarquía tipográfica.
- **Notice:** bloque informativo verde pálido con borde coordinado y título Archivo; no representa error.
- **Question Block:** pregunta de reflexión delimitada por reglas superior, inferior e izquierda; el acento lateral usa lima profunda y el texto principal usa Archivo.

### Inputs / Fields
- **Page Selector:** papel frío, borde gris verdoso de 1px, radio compacto y altura de 2.25rem; pasa a 2.75rem y ocupa el espacio central en móvil.
- **Textarea:** fondo blanco, borde gris verdoso, radio compacto, relleno de 0.75rem y altura mínima de 5rem; admite redimensionamiento vertical.
- **Checkbox:** conserva el control nativo dentro de una etiqueta completa. La validación requerida es nativa del navegador.
- **Focus:** los campos comparten el contorno global lima de 3px. No hay estilos visuales implementados para error o disabled en textareas.

### Navigation
- **Topbar:** petróleo profundo, marca CECAR blanca, estado de lectura compacto, descarga y progreso lima de 2px.
- **Chapter Rail:** índice petróleo de 18rem; cada fila usa número lima y texto atenuado. Hover añade una capa aqua tenue; el estado actual añade una capa algo más fuerte y una regla lima interior de 3px.
- **Mobile Index:** hoja modal lateral a altura completa; invierte la lista hacia papel, tinta suave y selección verde pálida.
- **Keyboard:** las flechas izquierda y derecha cambian de página cuando ningún diálogo o campo está activo. La navegación actual se comunica con `aria-current="page"`.

### Document Spine

El lomo es el componente firma del sistema. Une página web, portada y PDF; su gradiente expresa avance desde señal lima a relación aqua y estructura petróleo. Nunca se usa como borde genérico.

### Interactive Map

El mapa dispone una situación central petróleo dentro de dos órbitas discontinuas. Cinco hotspots lima numerados abren capas de análisis. Cada punto pulsa cada 2.6s; en móvil crece, y con preferencia de movimiento reducido la animación se reduce a una sola iteración prácticamente instantánea.

### Dialogs And Feedback

Los diálogos usan papel frío, cabecera petróleo y, en capas de contenido, un acento superior tricolor de 5px. El backdrop aplica oscuridad y desenfoque. El toast aparece en la esquina inferior derecha con borde inferior lima; transiciona opacidad y desplazamiento, permanece 3.6s y anuncia su contenido mediante una región de estado.

### Motion

Los estados simples usan 180ms con `ease-out`. El progreso y la entrada de contenido usan 520ms con `cubic-bezier(.16, 1, .3, 1)`; la hoja entrante combina desplazamiento vertical de 12px, desenfoque de 3px y opacidad inicial. El toast usa 180ms para opacidad y 280ms para posición. `prefers-reduced-motion: reduce` elimina scroll suave y reduce todas las animaciones y transiciones a 0.01ms con una sola iteración.

### Accessibility States

El salto a contenido aparece al recibir foco. El foco visible global es lima, los iconos decorativos llevan `aria-hidden`, las acciones iconográficas tienen nombre accesible, los diálogos se asocian a su título y los cambios de estado usan regiones `aria-live`. Los controles deshabilitados cambian de color u opacidad y bloquean el cursor. El foco se mueve a la nueva página cuando la navegación lo requiere, sin desplazarla antes de actualizar.

## Do's and Don'ts

### Do:
- **Do** mantener la hoja como centro visual y alinear con ella las herramientas de lectura.
- **Do** usar la lima para acciones, progreso, foco, numeración y nodos activables.
- **Do** conservar el lomo tricolor en páginas interiores y el lomo lima en portada, tanto en web como en A4.
- **Do** usar Archivo para estructura y Libre Franklin para explicación sostenida.
- **Do** traducir la interactividad a contenido estático equivalente en PDF.
- **Do** preservar foco visible, nombres accesibles, navegación por teclado y reducción de movimiento.

### Don't:
- **Don't** convertir la experiencia en un tablero de tarjetas independientes o en un directorio institucional.
- **Don't** añadir sombras a listas, tablas, avisos, fichas o filas de navegación.
- **Don't** usar lima como gran fondo decorativo fuera de la firma de portada.
- **Don't** redondear la hoja, las tablas, los avisos o los diálogos.
- **Don't** usar círculos sin una función relacional, ordinal o interactiva.
- **Don't** ocultar contenido esencial del PDF detrás de una acción que solo exista en web.

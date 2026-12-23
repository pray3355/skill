[🇺🇸 EN](../../README.md) · [🇨🇳 简中](README.zh-CN.md) · [🇯🇵 日本語](README.ja.md) · [🇰🇷 한국어](README.ko.md) · [🇫🇷 FR](README.fr.md) · [🇧🇷 PT-BR](README.pt-BR.md) · [🇹🇷 TR](README.tr.md) · [🇮🇩 ID](README.id.md) · [**🇪🇸 ES**](README.es.md)

# 🎬 Stickman Video Director

Animaciones de stickman para canales sin rostro: un mensaje a tu agente de IA → apruebas guion y vista previa → video terminado con guion, voz en off, subtítulos y sonido, en uno de 20 estilos. Pensado para Claude Code y Codex; sirve cualquier agente que lea/escriba archivos y ejecute comandos, con resultados según modelo y herramientas: una gran capacidad de código es lo que más se acerca a las muestras. Sin After Effects ni suscripción SaaS por el skill en sí.

Upstream: [github.com/doorlessai/stickman-video-director](https://github.com/doorlessai/stickman-video-director) · [Guía en X](https://x.com/AveryRunsAI/status/2124444676937621723) · MIT (ver abajo). En esta copia, `../../SKILL.md` y `../../references/` llevan las instrucciones ejecutables; este README es la descripción general e índice de estilos.

<a id="creation-modes"></a>

## Dos modos de creación

Empieza con una idea, artículo, enlace o guion completo. Ambos modos: videos cortos y largos, `16:9` o `9:16`, subtítulos, voz en off, música y efectos configurables por estilo.

### A · Model Engine

Prompts y guiones gráficos van a un modelo de video que produce clips fluidos: movimiento natural, iluminación cinematográfica, dinámica vívida. Ideal con acceso a generación de video (Google Flow, API económica o modelo local) para contenido corto impactante.

- Flujo: confirma guion y estilo, recibe prompts por escena y genera los clips manualmente o deja que el agente los genere en un navegador, una las escenas y añada subtítulos y audio.
- Resultado: guion gráfico + prompts de escena + (archivo de video completo).
- Costo: consume créditos/puntos de generación de video; los videos más largos aumentan mucho el costo y el trabajo de regenerar tomas.
- Las muestras actuales de A se crearon con [Google Flow](https://flow.google.com/); otra plataforma puede sustituirlo. Antes de pedir producción automática, asegúrate de haber iniciado sesión y de tener créditos.
- Consistencia por texto a video: para rasgos complejos (peinado, traje), añade una imagen de referencia del personaje y reúsala en cada clip.

### B · Code Engine

Recursos visuales en capas que el código anima, compone y renderiza en local: consistencia estable con recursos reutilizables, ritmo preciso, control de composición y ajustes locales sencillos. Ideal para aprovechar cuota de Codex o Claude Code sin créditos de video.

- Flujo: confirma el guion y una muestra de 20 segundos del estilo elegido; el agente prepara recursos, escribe el código y se encarga de animación, subtítulos, audio y renderizado local.
- Resultado: biblioteca de recursos en capas (personajes/escenas/objetos) + archivo de video completo.
- Costo: sin créditos de modelos de video; renderiza en local con la cuota de agente existente y herramientas básicas de imagen/TTS.
- Las muestras de B se hicieron con Codex: su modelo de imagen `gpt-image-2` generó los recursos y el código animó las capas. Puedes elegir otro modelo de imagen; Codex no necesita API aparte de imágenes. Antes de producir automáticamente, el agente debe leer/escribir archivos, ejecutar terminal y tener las herramientas configuradas.
- Los nombres en los pies de muestra (Bodi, Fola, Brian, Claire, The Pharaoh 3, Myrrdin) son las voces de texto a voz de esas muestras; puedes elegir cualquier voz.

<a id="quick-start"></a>

## 🧭 Primeros pasos

Para acercarte a las muestras, usa IA con gran capacidad de código (Codex o Claude Code); otros agentes con archivos y comandos sirven, con resultados variables.

### 1. Instala el skill

La primera vez, tu agente revisará la configuración necesaria y te ayudará a instalar o configurar lo que falte:

```text
Ayúdame a instalar este skill:
https://github.com/doorlessai/stickman-video-director

Después de instalarlo, lee SKILL.md y dime que estás listo.
```

Instalación manual: `../../references/installation-troubleshooting.md` en esta copia (upstream: `skills/directing-stickman-videos/references/installation-troubleshooting.md`).

### 2. Elige un estilo y un modo

**A · Model Engine** — adapta este prompt:

```text
Usa Model Engine (A) para convertir el siguiente tema o texto en un video de stickman:
[Escribe un tema, pega tu texto o describe tu idea]

Requisitos: horizontal 16:9, estilo A3 “Cueva prehistórica”. Empieza con un video de 30 segundos.

Primero, dame un esquema de la historia, un plan de audio y un guion gráfico.
Cuando los apruebe, dame prompts de generación de video autocontenidos para cada escena.
```

Tras aprobar el guion gráfico, genera los clips manualmente o con el navegador del agente, empezando por una prueba de baja resolución; luego el agente completa los clips y monta el video con subtítulos y audio. Un clip generado es material de origen, no una toma terminada: recorta, divide y combina en la edición. Google Flow es lo que más se acerca a las muestras; mira el [tutorial en X](https://x.com/AveryRunsAI/status/2124444676937621723?a=ONRkcoLggSVni_b78rQ&s=20).

**B · Code Engine** — adapta este prompt:

```text
Usa Code Engine (B) para convertir el siguiente tema o artículo en un video de stickman atractivo:
[Pega un artículo, una noticia o un enlace, o describe tu tema]

Requisitos: horizontal 16:9, 8 minutos, estilo B1 “Arte de línea minimalista”, con voz en off, subtítulos y efectos de sonido.

Primero, comprueba que las herramientas locales de generación de imágenes y renderizado estén listas. Luego dame un guion completo y una vista previa de los primeros 20 segundos con audio.
Cuando apruebe ambos, prepara automáticamente todos los recursos, escribe el código y renderiza el video completo en local.
```

Tras aprobar guion y vista previa, el agente prepara recursos, animación, subtítulos y audio según el estilo, renderiza el video completo en local y te da una vista previa. Para ediciones puntuales, pide ajustar solo esa sección manteniendo las partes aprobadas.

### 3. Miniatura, título y descripción

```text
Crea una miniatura, un título, una descripción y un comentario fijado para el video que acabamos de hacer, con el estilo visual aprobado.
```


<a id="style-gallery"></a>

## Índice de estilos

Descripciones completas, ejemplos, GIF y enlaces de muestra: `README.es-style-gallery.md` (Detail Files). Suscriptores según el README upstream.

<a id="a-styles"></a>

### A · Estilos Model Engine

- **A1 Clásico blanco y negro** — tinta negra nítida sobre blanco (A1.1) o blanco sobre negro (A1.2), pocos acentos brillantes, metáforas visuales (la ansiedad como jaula, la atención como batería que se agota). Ciencia, psicología, crecimiento personal, análisis de negocios.
- **A2 Pop moderno** — gorro rojo, camisa amarilla. A2.1 Tech minimalista: espacio en blanco, interfaces cristal, luz cian. A2.2 Historia colorida: escenarios ricos, profundidad, luz según ambiente. IA, tecnología, tutoriales, crecimiento, historias cotidianas.
- **A3 Cueva prehistórica** — inspirado en [@Zenn0009](https://www.youtube.com/@Zenn0009) (200K suscriptores). Líneas toscas a mano, cuevas y fogatas terrosas, grandes reacciones y pausas cómicas; problemas modernos en un mundo prehistórico. Sátira laboral, naturaleza humana, qué pasaría si, comedia negra, fábulas, historias para niños que aprenden inglés.
- **A4 Narración acogedora** — escenarios cotidianos coloridos (estaciones, dormitorios, cafés de esquina), luz suave, gestos discretos, primeros planos emocionales. Relaciones, emociones cotidianas, crecimiento personal, hábitos, ansiedad y agotamiento.
- **A5 Caricatura histórica** — cabezas redondas blancas, contornos de tinta marcados, escenarios coloridos de época; trajes, edificios y objetos sitúan la época (samurái de Edo, antiguo Egipto). Historia mundial, civilizaciones, vida cotidiana del pasado, personajes históricos, shorts humorísticos de historia. Aporte de estilo y prompt: [Lawal Ridwan / @leksautomate](https://github.com/leksautomate).
- **A6 Ámbar noir** — inspirado en [@IfverseTales](https://www.youtube.com/@IfverseTales) (60K suscriptores ganados en 3 semanas). Figura con sudadera naranja, luz ámbar, sombras profundas color ciruela, escenas urbanas en capas, cámara contenida, sin presentador que hable. Qué pasaría si, fábulas modernas, psicología, descubrimientos inesperados, giros.
- **A7 Animación rubber hose** — stickman de líneas finas (cara circular blanca, dos mechones curvados) en escenarios vintage; salvia apagada, marfil, acentos rojo desvaído; gestos elásticos, caras expresivas, interacción con objetos. Comedia absurda, fábulas, giros, shorts musicales.
- **A8 Studio Ghibli** — pintado a mano: cielos y mares azul profundo, nubes imponentes, fondos de gouache, bloques de color intensos, sombras nítidas; figuras cel planas, cabezas redondas, ojos de punto, extremidades finas. Viajes, aventuras cotidianas, vida laboral, fábulas con fantasía.
- **A9 Voxel Sandbox** — cabeza de cubo blanca, dos ojos cuadrados, extremidades negras delgadas en un mundo de bloques (del bosque de hongos luminoso a azoteas soleadas); cada mecanismo tiene una recompensa visible. Aventuras cortas, rompecabezas de construcción, rescates, historias tipo videojuego con objetivo claro.
- **A10 Animación en papel fotograma a fotograma** — teatrillo de papel recortado en capas; cabeza de papel marfil, extremidades finas color carbón, fibras visibles y sombras entre capas; ritmo stop-motion, los objetos cambian de forma. Fábulas cotidianas, cortos sin diálogo, giros cómicos al manipular un objeto.

<a id="b-styles"></a>

### B · Estilos Code Engine

- **B1 Arte de línea minimalista** — papel casi blanco, marcas dibujadas a mano, texto titular con propósito, caras expresivas y pocos objetos coloridos, animación sutil. Explicaciones de YouTube, educación, psicología, crecimiento personal, historias de trabajo, presentaciones de producto.
- **B2 Dibujo a mano colorido** — inspirado en [@PsychToonsHQ](https://www.youtube.com/@PsychToonsHQ) (200K suscriptores). Texturas cálidas de papel, líneas finas de tinta, colores suaves, toques manuscritos, subtítulos en papel marfil, metáforas ilustradas, movimiento suave. Psicología cotidiana, sueño, hábitos, atención, crecimiento personal.
- **B3 TV retro** — inspirado en [@BradikininVideos](https://www.youtube.com/@BradikininVideos) (55K suscriptores ganados en 3 semanas). Personajes redondeados blancos y grises, leve brillo, textura analógica y líneas de escaneo, figuras luminosas sobre pantallas oscuras, texto blanco limpio. Ciencia cotidiana, psicología, comportamiento animal, datos curiosos, misterios cortos.
- **B4 Thriller de supervivencia** — inspirado en [@BeanieSurvives](https://www.youtube.com/@BeanieSurvives) (100K suscriptores ganados en 3 semanas). Cabezas redondas blancas, guantes blancos, luz y sombra marcadas, aperturas a medio oscurecer, primeros planos inquietantes, amenazas desde la oscuridad. Sonido: narración con voz de Brian, cama ambiental silenciosa y continua, efectos guiados por la historia. Reglas de supervivencia, leyendas urbanas, escapes de desastres, suspenso con giro.
- **B5 Explicador con avatar** — presentador con micrófono en la esquina (personajes conocidos requieren autorización) y stickmen que representan la idea; papel cálido, tipografía negra y roja, peso exagerado y objetos que se transforman. Sonido: narración al mando, sincronización labial y subtítulos con la voz, efectos sobre la acción. Explicaciones, psicología, cultura pop, comentarios ingeniosos.
- **B6 Animación de historias meme** — inspirado en [@RicksClips3000](https://www.youtube.com/@RicksClips3000) (alrededor de 180.000 suscriptores). Caras meme, líneas sueltas de distinto grosor, pintura mate, colores suaves; mejor en vertical. Seguimientos laterales, profundidad en capas, reacciones, pausas de remate. Rarezas históricas, estafas, comedia absurda, giros.
- **B7 Teatro píxel** — pixel art nítido, elenco blanco expresivo, paletas propias de cada escena, sin bordes borrosos ni sustitutos de vectores suaves; reflexión final, pulsaciones de teclas en píxel, texto que palpita suavemente, música adecuada. Historias guiadas por decisiones, lecciones de vida irónicas, comedia negra, fábulas emotivas con giro de videojuego.
- **B8 Mitología griega** — inspirado en [@HeyHistorically](https://www.youtube.com/@HeyHistorically) (alrededor de 1,65M suscriptores). Elenco consistente de caricatura 2D, templos, patios y palacios pictóricos, luz dorada cálida; los toques naturales llevan a cambios visibles y reacciones, de planos generales a pequeños detalles. Mitos griegos, leyendas, poder, destino, decisiones difíciles.
- **B9 Animación de pizarra** — inspirado en [@abettermind](https://www.youtube.com/@abettermind) (alrededor de 40K suscriptores). Figuras, flechas y notas trazo a trazo en un diagrama que crece, con selecciones, ediciones y arrastres; lienzo blanco, líneas negras finas, subtítulos grises manuscritos de una línea; horizontal o vertical nativo. Conocimiento, psicología, procesos, comparaciones. Música de muestra: [Tiptoes — Myuu](https://www.youtube.com/watch?v=lJKeIzPzrWE).
- **B10 Escenas de la vida cotidiana** — figuras blancas de rasgos sencillos en un entorno ilustrado; escena nocturna de tonos fríos o interior de luz cálida; sin narración por defecto; el gesto, los subtítulos breves y el sonido cuentan la historia. Hábitos cotidianos, distracciones, pequeñas decisiones con consecuencias visibles.
- **B11** — nuevos estilos de Code Engine y animaciones procedurales en preparación upstream.

<a id="thumbnail-publishing-kit"></a>

## 🖼️ Kit de miniaturas de alto CTR y publicación

Paquete de acabado para ambos modos, a juego con personaje, estilo, paleta y conflicto aprobados, con metadatos de YouTube listos. Al confirmar el video final el agente lo ofrece; es opcional y saltarlo no retrasa la entrega. O pídelo directamente:

```text
Genera el kit de miniaturas y publicación para este video:
- 1 imagen de miniatura horizontal 16:9 a juego con el estilo artístico aprobado
- 5 opciones de título para YouTube
- Una descripción, etiquetas relevantes y marcas de tiempo verificadas, si están disponibles
- 1 pregunta de interacción para el comentario fijado
- Una lista de verificación previa a la publicación con los puntos pendientes claramente marcados
```

Qué incluye:

- **Imagen de miniatura**: portada 16:9, generada si hay herramienta de imagen adecuada y se aprueba el costo. Contradicciones visuales marcadas, siluetas limpias, tipografía legible en el móvil. Ejemplos: «¿SIN CÁMARA?», «EL PRIMER TRABAJO», «SAMURÁI VS IMPUESTOS», «TÚ vs TÚ», «OCUPADO ≠ MEJOR», «3AM. OTRA VEZ.» (`../../assets/readme/thumbnails/`; imágenes en la galería).
- **5 variantes de título de alto CTR** para intención de búsqueda, brechas de curiosidad y atractivo general, respaldadas por 30 formatos integrados en `../../references/youtube-title-formats.md`.
- **Descripción y SEO para YouTube Studio**: resumen del tema, etiquetas relevantes y marcas de tiempo cuando el corte final o una línea de tiempo verificada lo permiten.
- **Gancho para el comentario fijado**: una pregunta relevante que invite a discusión real.
- **Lista de verificación previa a la publicación**: zonas seguras en el móvil, contraste, precisión del contenido y estado de revisión de derechos de medios. La autorización de Content-ID y la elegibilidad de monetización no están garantizadas.

Si no hay herramienta de imagen disponible, el agente explica el hueco y aun así entrega el paquete de texto. Una solicitud temprana basada en un guion aprobado produce borradores, con las revisiones del corte final pendientes. Descarga la portada y copia el texto en YouTube Studio o TikTok según corresponda; nada se sube ni se publica automáticamente.

<a id="faq"></a>

## ❓ Preguntas frecuentes

**¿Es realmente gratis?** El skill sí: MIT, personal y comercial, sin suscripción (frente a SaaS de $30–$60/mes). Cuestan los servicios conectados: plan del agente, APIs de imagen/voz (Gemini, ElevenLabs) y, en A, créditos de video (Flow).

**¿Qué herramientas se recomiendan?** Las de los modos arriba (Flow para A, Codex para B); en cualquier caso, empieza con una muestra corta con audio para revisar estilo, subtítulos y sonido antes del video completo.

**¿Puedo empezar sin guion?** Sí: pega una idea en bruto, una idea de ducha, un enlace de noticias o un artículo de blog. El director extrae el conflicto central, escribe un gancho de 3 segundos y estructura historia y planos según tema, duración y estilo, con ritmo cómico y pistas de voz en off.

**¿Cómo mantiene la retención?** Gancho de 3 segundos (contradicción visual inmediata o brecha de curiosidad), metáforas visuales para ideas abstractas (la ansiedad como rueda de hámster que se encoge, el agotamiento como batería al 1%) y ritmo con pausas estructuradas, planos de reacción y pistas de efectos de sonido.

**¿Puedo monetizar los videos?** Sí, son tuyos; cada uno tiene guion, ritmo y puesta en escena propios, no material reutilizado. YouTube Partner Program y TikTok Creator Rewards deciden según tu canal en conjunto: añade tus ideas y tu voz, publica con constancia y sigue las reglas de IA de cada plataforma.

**¿Necesito saber programar o una GPU cara?** No. En A, los clips se generan en plataformas en línea; en B, el agente escribe el código y renderiza en local. El rendimiento de tu computadora afecta la velocidad de producción, no la viabilidad.

## Seguridad, recursos y licencia

- Local con Python, Node.js y `ffmpeg`, cero telemetría según upstream. Claves de API solo desde variables de entorno, para `generativelanguage.googleapis.com`, `api.apimart.ai` o `deeptimetoken.com` si se configuran. Resumen IA: [web oficial](https://doorlessai.github.io/stickman-video-director/) y `../../llms.txt`.
- La biblioteca de sonido B (`../../references/b-audio-library.md`) tiene 774 efectos de sonido y transiciones, 31 pistas de música y 85 stingers musicales cortos, con licencia y listos para usar.
- [Licencia MIT](https://github.com/doorlessai/stickman-video-director/blob/main/LICENSE): uso, modificación, distribución y uso comercial libres; conserva el aviso de copyright y licencia al distribuir el proyecto o partes sustanciales. Música, efectos y recursos de terceros conservan sus licencias y atribución; ver sus avisos. «Tal cual», sin garantía.

## Detail Files

- `../../README.es-style-gallery.md` — galería upstream en español: descripciones completas por estilo, títulos y pies de ejemplo, GIF de vista previa y enlaces a videos de muestra de A1–A10 y B1–B10, más las imágenes de ejemplo de miniaturas. Ábrelo con `muse.read` al elegir un estilo por sus muestras o cuando se necesite un enlace de muestra/vista previa.
- `../../README.es-upstream-extras.md` — ofertas de socios de API/patrocinadores upstream, hoja de ruta de estrellas, estilos planeados, enlaces de comunidad, proyecto hermano (Explainer Video) y tabla comparativa. Los precios y ofertas allí son afirmaciones upstream, no verificadas como actuales; ábrelo con `muse.read` solo cuando el usuario pregunte por patrocinadores, hoja de ruta, estilos planeados o comunidad.

# Fotos a regenerar

Revisión del 13/10/2026. Son renders ilustrativos (Higgsfield), igual que el resto. Los prompts están
en inglés porque los modelos de imagen los siguen mejor.

**Al reemplazar una foto:** mismo nombre de archivo; productos en JPG 4:3 de 960 × 720 px (~40-60 KB),
banner en 2560 × 1097 px. Si el color de tela que se ve cambia, actualizar `"telaFoto"` del producto en
`src/content/products.json` (la tarjeta arranca con ese color y la pastilla tiene que coincidir).

Estilo común (agregar al final de cada prompt, es el de las fotos actuales):

> Photorealistic interior product photography, soft natural daylight, warm off-white walls, calm
> minimalist Scandinavian style, realistic woven acoustic fabric texture with crisp tailored edges,
> no text, no logos, no people unless stated.

Telas de la marca: negro `#151617`, grafito `#3A3D40`, gris claro `#B9BBBC`, arena `#CFC5B4`,
azul `#3F5E78`, petróleo `#1F4E57`.

## 1. Banner de productos · `src/assets/productos.jpg` (21:9)

Problema: piezas paradas en el piso, a escalas que no cierran (el hexágono y el triángulo parecen de
juguete) y sin apoyo creíble. Mejor mostrarlas como se usan: en la pared.

> Wide 21:9 straight-on shot of a warm off-white plaster wall with a composition of fabric-wrapped
> acoustic panels mounted on it, all 5 cm thick and casting soft short shadows: two tall rectangular
> panels 120 x 60 cm in charcoal graphite, one slim tall panel in light grey, a cluster of three
> hexagonal panels in deep petrol teal, sand beige and graphite, and four triangular panels in sand
> beige and petrol teal forming a band. Consistent real-world scale between pieces. All panels on the
> right two-thirds of the frame, the left third is empty wall with gentle window light. Light oak
> floor strip at the bottom edge.

Encuadre: la web recorta al 75 % horizontal y en celular a 16:9; dejar las piezas a la derecha pero
sin pegarlas al borde.

## 2. Baffle colgante · `public/productos/baffle-colgante.jpg`

Problema: cada baffle cuelga de un solo cable, en vertical (parado) y muy bajo, casi sobre las mesas.
Los baffles se cuelgan **acostados** (120 cm de largo en horizontal, 40-60 cm de alto), con **dos
cables** cada uno, todos a la misma altura y a 20-40 cm del techo, en filas paralelas.

> Bright modern restaurant with a 3.5 m white ceiling. Eight vertical acoustic baffles hang high near
> the ceiling in parallel evenly spaced rows: each baffle is a flat fabric-wrapped slab 120 cm long
> horizontally, 40 cm tall and 5 cm thick, long edge parallel to the ceiling, its top edge about 30 cm
> below the ceiling, suspended by two thin steel cables near each end, all perfectly level and at the
> same height. Sand beige fabric on both faces. The baffles occupy the upper half of the image; below,
> plenty of clearance over light oak tables, chairs and a few plants. Camera at standing eye level,
> looking slightly up along the rows to show their rhythm.

`telaFoto`: `arena`.

## 3. Nube acústica de techo · `public/productos/nube-techo.jpg`

Problema: está bien resuelta pero el ambiente es una habitación vacía; no se ve premium.

> Refined home recording studio control room at dusk: walnut mixing desk with two studio monitors, a
> designer leather chair, light oak slat wall behind, warm indirect architectural lighting. Above the
> listening position hangs one large square acoustic ceiling cloud, 120 x 120 cm and 10 cm thick,
> wrapped in charcoal graphite fabric, perfectly flat with sharp tailored corners, suspended
> horizontally about 40 cm below the ceiling by four thin steel cables at the corners. Low camera
> angle from behind the chair, so the underside and the crisp edge of the cloud read clearly against
> the light ceiling.

Alternativa sin estudio: sala de reuniones con mesa de madera larga y la nube centrada sobre la mesa.
`telaFoto`: `grafito`.

## 4. Separador de escritorio · `public/productos/separador-escritorio.jpg`

Problema: los dos monitores miran para el mismo lado y el panel no separa a nadie. Tiene que verse el
caso real: dos puestos **enfrentados** y el separador en el medio, tapando la vista de uno al otro.

> Modern open-plan office. Two white desks pushed together front to front form a shared bench, with
> two workstations facing each other: each side has its own monitor, keyboard and black mesh chair.
> Along the center line where the desks meet, a long low acoustic desk divider 140 cm wide, rising
> about 45 cm above the desktop and 3 cm thick, wrapped in light grey fabric on both faces, is fixed to
> the desk edge with two slim black metal clamps. The divider stands between the two monitors, which
> sit back to back on opposite sides of it, blocking the line of sight between the two workers. Side
> view perpendicular to the divider, at seated eye level, showing both workstations.

Si se quiere mostrar uso: «a man and a woman working on each side, the divider hides each other's
screens». `telaFoto`: `gris`.

## 5. Panel hexagonal · `public/productos/panel-hexagonal.jpg` (opcional)

El pack es de 6 y la foto muestra 5 piezas.

> Six hexagonal acoustic panels, 5 cm thick, mounted on a warm off-white wall in a tight honeycomb
> cluster: two graphite, two light grey, two petrol teal. Straight-on view, soft side light.

`telaFoto`: `mix`.

// Genera el catálogo para clientes en PDF con los mismos datos de la web.
// Uso: node --no-warnings scripts/catalogo.mjs "C:/ruta/Catálogo.pdf"
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { absorcion, BANDAS, difusion } from "../src/lib/acustica.ts";

const salida = process.argv[2];
if (!salida) throw new Error("Falta la ruta del PDF.");
const raiz = new URL("../", import.meta.url);
const leer = (r) => readFileSync(new URL(r, raiz));
const cat = JSON.parse(leer("src/content/products.json"));
const foto = (r) =>
  `data:image/jpeg;base64,${leer(r.startsWith("/") ? `public${r}` : `scripts/catalogo/${r}`).toString("base64")}`;
const logo = leer("public/brand/logo-horizontal.svg").toString();
const WA = "https://wa.me/5493424639480?text=";
const coma = (n) => n.toFixed(2).replace(".", ",");
const hz = (f) => (f >= 1000 ? `${f / 1000}k` : f);

const barras = (bandas) =>
  `<div class="barras">${bandas
    .map(
      (b, i) =>
        `<div><b>${coma(b)}</b><i><s style="height:${Math.round(b * 100)}%"></s></i><span>${hz(BANDAS[i])}</span></div>`,
    )
    .join("")}</div>`;

function curva(t, espesores = []) {
  if (!t) return "";
  if (t.tipo === "difusor") {
    const { bandas, desdeHz } = difusion(t);
    return `<div class="curva"><p><span>Difusión estimada (Hz)</span><strong>Desde ${desdeHz.toLocaleString("es-AR")} Hz</strong></p>${barras(bandas)}</div>`;
  }
  const r = t.armados.map((a) => absorcion(a, t.montaje));
  const otros = r
    .slice(1)
    .map((x, i) => `${espesores[i + 1]}: NRC ${coma(x.nrc)}`)
    .join(" · ");
  const cual = r.length > 1 ? `${espesores[0]} · ` : "";
  return `<div class="curva"><p><span>${cual}Absorción estimada${t.montaje === "libre" ? " por cada cara" : ""} (Hz)</span><strong>NRC ${coma(r[0].nrc)}</strong></p>${barras(r[0].bandas)}${otros ? `<p class="otros">${otros}</p>` : ""}</div>`;
}

const fila = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : "");
const pagina = (html, clase = "") =>
  `<section class="${clase}">${html}</section>`;
let n = 1;
const pie = (t) => `<footer><span>${t}</span><span>${++n}</span></footer>`;

const producto = (id, nota = "") => {
  const p = cat.productos.find((x) => x.id === id);
  if (!p?.publicado) throw new Error(`No publicado: ${id}`);
  return `<article><div><div class="foto" style="background-image:url(${foto(p.imagen)})">${nota ? `<em>${nota}</em>` : ""}</div>${curva(p.tecnico, p.espesores)}</div>
<div class="txt"><h3>${p.nombre}</h3><p class="res">${p.resumen}</p><p class="det">${p.detalle}</p>
<dl>${fila("Medidas", p.medidas.map((m) => m.replaceAll(" ", "\u00a0")).join(" · "))}${fila("Espesor", p.espesores.join(" · "))}${p.tela ? fila("Tela", "Color a elección") : ""}</dl></div></article>`;
};
const par = (titulo, texto, ids) =>
  pagina(
    `<header><h2>${titulo}</h2><p>${texto}</p></header>${ids.map((i) => producto(...[].concat(i))).join("")}${pie(titulo)}`,
    "par",
  );
const grupo = (id) => cat.categorias.find((c) => c.id === id);
const comp = (id) => cat.complementos.find((c) => c.id === id);
const mat = (id) => cat.materiales.find((m) => m.id === id);
const ficha = (img, eyebrow, nombre, texto, extra, nota = "") =>
  `<article class="mini"><div class="foto" style="background-image:url(${foto(img)})">${nota ? `<em>${nota}</em>` : ""}</div><div class="txt"><small>${eyebrow}</small><h3>${nombre}</h3><p class="det">${texto}</p>${extra}</div></article>`;
const datos = (m) => `<dl>${m.datos.map(([k, v]) => fila(k, v)).join("")}</dl>`;
const contenido = [
  ["Cómo trabajamos", 2],
  ["Paneles de pared", 3],
  ["Techo y esquinas", 4],
  ["Móviles y formas", 5],
  ["Difusores", 6],
  ["En obra", 7],
  ["Revestimientos y espumas", 8],
  ["Aislación y lana de roca", 9],
];
const [llave, asesor] = cat.servicios;

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Catálogo Acústica Santa Fe</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&display=block">
<style>
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0}
body{font:400 9.5pt/1.5 Manrope;color:#1d1f21;-webkit-print-color-adjust:exact}
section{width:210mm;height:297mm;padding:16mm 16mm 0;position:relative;overflow:hidden;break-after:page}section:last-child{break-after:auto}
h1,h2,h3{font-weight:300;letter-spacing:-.03em;line-height:1.08}h2{font-size:27pt}h3{font-size:17pt}
header{display:grid;grid-template-columns:1fr 1fr;gap:10mm;align-items:end;margin-bottom:9mm}header p{color:#6d7073}
footer{position:absolute;left:16mm;right:16mm;bottom:9mm;display:flex;justify-content:space-between;font-size:8pt;color:#6d7073;border-top:.3mm solid #e4e4e0;padding-top:2.5mm}
.foto{background:#f4f4f2 center/cover;border-radius:1mm;position:relative}.foto em{position:absolute;left:3mm;bottom:2.5mm;font-style:normal;font-size:7.5pt;background:#fff;padding:.4mm 2mm;border-radius:1mm}
.par article{display:grid;grid-template-columns:98mm 1fr;gap:8mm;margin-bottom:9mm}.par .foto{height:73.5mm}
.res{margin-top:3mm;font-size:10pt}.det{margin-top:2mm;color:#6d7073;font-size:8.8pt}
dl{margin-top:3mm;font-size:8.8pt}dl div{display:grid;grid-template-columns:19mm 1fr;gap:3mm;border-top:.3mm solid #e4e4e0;padding:1.3mm 0}dt{color:#6d7073}
.curva{background:#f4f4f2;border-radius:1mm;padding:3mm;margin-top:2mm;font-size:7.8pt}.curva p{display:flex;justify-content:space-between;gap:3mm;align-items:baseline;color:#6d7073}.curva strong{color:#1d1f21;font-weight:600;font-size:9.5pt;white-space:nowrap}.curva .otros{margin-top:1.5mm}
.barras{display:grid;grid-template-columns:repeat(6,1fr);gap:1.5mm;text-align:center;margin-top:1.5mm}.barras b{font-weight:500;display:block}.barras i{display:flex;align-items:flex-end;height:9mm;background:#e4e4e0}.barras s{width:100%;background:#3f5e78}.barras span{color:#6d7073}
.portada{background:#1d1f21 center/cover;color:#fff}.portada:before{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(transparent,#1d1f21e6 62%)}
.portada .t{position:absolute;left:16mm;right:16mm;bottom:18mm}.portada h1{font-size:44pt;margin-bottom:6mm}.portada svg,.fin svg{width:52mm;height:auto;display:block}.portada .b{display:flex;justify-content:space-between;align-items:center}
.como h2{margin-bottom:9mm}.como .g{display:grid;grid-template-columns:1fr 1fr;gap:6mm}.caja{background:#f4f4f2;border-radius:1mm;padding:7mm}.caja ol,.caja ul{padding-left:4.5mm;margin-top:4mm}.caja li{margin:1.4mm 0}
.como .d{margin-top:10mm}.como .d p{margin-top:3mm;color:#6d7073}.idx{margin-top:10mm}.idx div{grid-template-columns:1fr auto;font-size:10pt;padding:1.9mm 0}
.obra{padding:0;background:#1d1f21;color:#fff}.obra .foto{height:128mm;border-radius:0}.obra .foto+.foto{margin-top:2mm}.obra p{padding:9mm 16mm;font-size:13pt;font-weight:300}
.mini{display:grid;grid-template-columns:66mm 1fr;gap:8mm;margin-bottom:8mm}.mini .foto{min-height:50mm}.mini small{color:#3f5e78;font-weight:500;font-size:8.5pt}.mini h3{font-size:15pt;margin-top:1mm}
.fin{background:#1d1f21;color:#fff}.fin h2{font-size:40pt;margin-top:60mm;max-width:150mm}.fin a{color:#fff}.fin dl{margin-top:16mm;font-size:12pt}.fin dl div{grid-template-columns:38mm 1fr;border-color:#45484b;padding:3.5mm 0}.fin dt,.fin .chica{color:#b9bbbd}.fin .chica{position:absolute;bottom:14mm;left:16mm;right:16mm;font-size:8pt}
</style></head><body>
<section class="portada" style="background-image:url(${foto("portada.jpg")})"><div class="t"><h1>Catálogo<br>de productos</h1><div class="b">${logo}<span>2027</span></div></div></section>
${pagina(
  `<h2>Primero el espacio,<br>después los productos.</h2><div class="g">
<div class="caja"><h3>${llave.nombre}</h3><ol>${llave.incluye.map((x) => `<li>${x}</li>`).join("")}</ol></div>
<div class="caja"><h3>${asesor.nombre}</h3><ul>${asesor.incluye.map((x) => `<li>${x}</li>`).join("")}</ul></div></div>
<div class="g d"><div><h3>Cómo leer los datos</h3><p><b>NRC:</b> cuánto sonido absorbe un panel. Cerca de 0 refleja casi todo; cerca de 1 absorbe casi todo.</p><p><b>Frecuencia:</b> 125 Hz son los graves y 4.000 Hz los agudos. La voz está sobre todo entre 250 y 4.000 Hz.</p><p><b>Estimado:</b> son cálculos nuestros según el material y el espesor, no ensayos de laboratorio.</p></div>
<div class="idx" style="margin-top:0"><h3>Contenido</h3><dl>${contenido.map(([k, v]) => fila(k, v)).join("")}</dl></div></div>${pie("Cómo trabajamos")}`,
  "como",
)}
${par("Paneles de pared", grupo("pared").resumen, ["panel-absorbente", "panel-hexagonal"])}
${par("Techo y esquinas", grupo("techo-esquinas").resumen, ["nube-techo", "trampa-graves"])}
${par("Móviles y formas", "Una pantalla que se mueve sin obra y triángulos para armar composiciones.", ["panel-movil", ["panel-triangular", "Imagen de referencia"]])}
${par("Difusores", grupo("difusores").resumen, ["difusor-skyline", "difusor-qrd"])}
${pagina(`<div class="foto" style="background-image:url(${foto("obra-sala.jpg")})"></div><div class="foto" style="background-image:url(${foto("obra-control.jpg")})"></div><p>Estudio de grabación tratado con piezas de fabricación propia.</p>${(n++, "")}`, "obra")}
${pagina(
  `<header><h2>Revestimientos<br>y espumas</h2><p>No los fabricamos nosotros: los elegimos según lo que necesita tu espacio.</p></header>
${(() => {
  const p = cat.productos.find((x) => x.id === "panel-listones");
  return ficha(
    p.imagen,
    "Decorativo",
    p.nombre,
    p.resumen,
    `<dl>${fila("Medida", p.medidas.map((m) => m.replaceAll(" ", "\u00a0")).join(" · "))}</dl>${curva(p.tecnico, p.espesores)}`,
    "Imagen de referencia",
  );
})()}
${["revestimiento-pet", "placas-livianas"]
  .map((i) => comp(i))
  .map((c) =>
    ficha(
      c.imagen,
      c.necesidad,
      c.nombre,
      `${c.resumen} ${c.aclaracion}`,
      curva(c.tecnico),
    ),
  )
  .join("")}${pie("Revestimientos y espumas")}`,
)}
${pagina(
  `<header><h2>Aislación<br>y lana de roca</h2><p>Se venden sueltos. Decinos cantidad y ciudad, y coordinamos el envío.</p></header>
${ficha("/productos/fab-flex.jpg", "Techos, galpones y steel frame", "EcoFiber Flex, manta aluminizada", "Frena el calor y la humedad en una sola capa. Va bajo la chapa, dentro de la pared o alrededor de conductos. No pica.", `<dl>${fila("Rollo", "15 m² · 50 mm")}${fila("Material", "Fibra de poliéster de 525 g/m² con cara de aluminio")}</dl>`)}
${["lana-roca-50", "lana-roca-100"]
  .map(mat)
  .map((m) =>
    ficha(
      m.imagen,
      m.necesidad,
      m.nombre,
      m.resumen,
      datos(m) + curva(m.tecnico),
    ),
  )
  .join("")}
<p class="det"><b>También:</b> lana de roca a granel, en paquetes de 5 kg.</p>
<p class="det"><b>Dentro de un proyecto:</b> barreras vinílicas, membranas, bandas para perfiles, compuestos para salas de máquinas, bajo piso y relleno de tabiques. Primero vemos por dónde pasa el ruido.</p>${pie("Aislación y lana de roca")}`,
)}
<section class="fin">${logo}<h2>Contanos qué pasa en tu espacio.</h2><dl>
${fila("WhatsApp", `<a href="${WA}${encodeURIComponent("Hola, vi el catálogo y quiero hacer una consulta.")}">+54 9 342 463-9480</a>`)}
${fila("Instagram", `<a href="https://instagram.com/acustica.santafe">@acustica.santafe</a>`)}
${fila("Web", `<a href="https://acusticasantafe.com">acusticasantafe.com</a>`)}
${fila("Base", "Santa Fe, Argentina. Trabajamos en todo el país")}</dl>
<p class="chica">Los precios se cotizan según medida, cantidad y destino. Los valores acústicos son estimados por cálculo.</p></section>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(html, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
// Cada página tiene alto fijo: si algo no entra, avisar en vez de cortarlo.
const problemas = await p.evaluate(() => [
  ...(document.fonts.check("300 20px Manrope") ? [] : ["No cargó Manrope"]),
  ...[...document.querySelectorAll("section")].flatMap((s, i) => {
    const pie = s.querySelector("footer,.chica");
    const tope =
      pie?.getBoundingClientRect().top ?? s.getBoundingClientRect().bottom;
    return [...s.querySelectorAll("article,.g,p:not(.chica),dl")].some(
      (e) => !pie?.contains(e) && e.getBoundingClientRect().bottom > tope,
    )
      ? [`Página ${i + 1}: el contenido no entra`]
      : [];
  }),
]);
await p.pdf({
  path: salida,
  preferCSSPageSize: true,
  printBackground: true,
  tagged: true,
});
await b.close();
console.log(problemas.length ? problemas.join("\n") : "Catálogo listo");

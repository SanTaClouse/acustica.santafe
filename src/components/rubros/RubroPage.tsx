import Image from "next/image";
import Link from "next/link";
import { getCatalog } from "@/content/catalog";
import { RUBROS, type Rubro } from "@/content/rubros";
import { SITE_URL } from "@/content/site";
import { breadcrumbs, JsonLd, NEGOCIO_ID, pageMetadata } from "@/content/seo";
import { WA_DIRECT_URL } from "@/lib/whatsapp";
import { ProyectoCta } from "@/components/cart/AddToCart";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { Faq } from "@/components/sections/Closing";
import { Medicion } from "@/components/sections/Medicion";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHead } from "@/components/ui/Section";

export function rubroMetadata(r: Rubro) {
  return pageMetadata({ path: r.path, ...r.seo });
}

// Enlaces entre rubros: ayudan a Google a relacionar las páginas.
const ESPACIOS: [path: string, nombre: string][] = [
  ...Object.values(RUBROS).map((r): [string, string] => [r.path, r.nombre]),
  ["/empresas", "Empresas e instituciones"],
];

function jsonLd(r: Rubro) {
  return {
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${r.path}#servicio`,
        name: r.seo.title,
        serviceType: "Acondicionamiento acústico",
        description: r.seo.description,
        url: `${SITE_URL}${r.path}`,
        provider: { "@id": NEGOCIO_ID },
        areaServed: { "@type": "Country", name: "Argentina" },
      },
      breadcrumbs([[r.nombre, r.path]]),
      {
        "@type": "FAQPage",
        mainEntity: r.preguntas.map(([pregunta, respuesta]) => ({
          "@type": "Question",
          name: pregunta,
          acceptedAnswer: { "@type": "Answer", text: respuesta },
        })),
      },
    ],
  };
}

export function RubroPage({ rubro: r }: { rubro: Rubro }) {
  const { productos, categorias, telas } = getCatalog();
  // Un id mal escrito rompe el build en lugar de dejar la grilla incompleta.
  const recomendados = r.productos.ids.map((id) => {
    const p = productos.find((x) => x.id === id);
    if (!p) throw new Error(`${r.path}: no existe el producto "${id}"`);
    return p;
  });
  const cta = { item: r.cta.item, espacio: r.espacio };

  return (
    <>
      <JsonLd data={jsonLd(r)} />

      <Container className="grid items-center gap-12 pt-[clamp(40px,7vw,96px)] lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <div>
          <nav aria-label="Ruta" className="text-sm text-muted">
            <Link href="/" className="underline">
              Inicio
            </Link>{" "}
            / {r.nombre}
          </nav>
          <div className="mt-8 eyebrow">{r.eyebrow}</div>
          <h1 className="mt-5.5 mb-6.5 text-[clamp(40px,4.6vw,64px)]">
            {r.titulo}
          </h1>
          <p className="lead">{r.bajada}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ProyectoCta {...cta}>{r.cta.boton}</ProyectoCta>
            <a href="#productos" className={buttonClass({ variant: "ghost" })}>
              Ver productos
            </a>
          </div>
        </div>
        <Image
          src={r.foto.src}
          alt={r.foto.alt}
          sizes="(min-width: 1024px) 55vw, 100vw"
          placeholder="blur"
          preload
          className={`aspect-[3/2] w-full rounded-card object-cover ${r.foto.encuadre ?? ""}`}
        />
      </Container>

      <Section id="problemas">
        <SectionHead
          eyebrow="Lo que resolvemos"
          title="¿Te pasa algo de esto?"
        />
        <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {r.problemas.map((p) => (
            <li key={p.titulo} className="min-w-0 border-t border-fg pt-6">
              <h3>{p.titulo}</h3>
              <p className="mt-3 max-w-[56ch] text-small text-muted">
                {p.texto}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="productos" className="tema-claro">
        <SectionHead
          eyebrow="Productos recomendados"
          title={r.productos.titulo}
          lead={r.productos.lead}
        />
        <ProductCatalog
          productos={recomendados}
          categorias={categorias}
          telas={telas}
          filtros={false}
        />
        <Link
          href="/#productos"
          className="mt-12 inline-block text-small font-medium underline"
        >
          Ver todos los productos →
        </Link>
      </Section>

      <Section id="como-trabajamos">
        <SectionHead eyebrow="Cómo trabajamos" title={r.pasos.titulo} />
        <ol className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {r.pasos.lista.map(([titulo, texto], i) => (
            <li key={titulo} className="min-w-0 border-t border-fg pt-6">
              <div className="text-[13px] font-semibold tracking-[0.1em] text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3.5 mb-3">{titulo}</h3>
              <p className="text-small text-muted">{texto}</p>
            </li>
          ))}
        </ol>
        {r.medicion && <Medicion />}
      </Section>

      <Faq preguntas={r.preguntas} />

      <div className="mt-(--section) bg-band py-[clamp(72px,10vw,140px)] text-white">
        <Container>
          <div className="eyebrow text-white/60">{r.eyebrow}</div>
          <h2 className="mt-5 max-w-[20ch]">{r.cta.titulo}</h2>
          <p className="mt-6 max-w-[52ch] text-lg text-white/72">
            {r.cta.texto}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ProyectoCta {...cta} variant="light">
              {r.cta.boton}
            </ProyectoCta>
            <a
              href={WA_DIRECT_URL}
              target="_blank"
              rel="noopener"
              className={buttonClass({ variant: "light-ghost" })}
            >
              Hablar por WhatsApp
            </a>
          </div>
          <nav
            aria-label="Otros espacios"
            className="mt-16 border-t border-white/15 pt-8 text-small text-white/72"
          >
            <div className="eyebrow text-white/60">También trabajamos en</div>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {ESPACIOS.filter(([path]) => path !== r.path).map(
                ([path, nombre]) => (
                  <li key={path}>
                    <Link href={path} className="underline hover:text-white">
                      {nombre}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </Container>
      </div>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import comercio from "@/assets/espacio-comercio.jpg";
import llaveEnMano from "@/assets/servicio-llave-en-mano.jpg";
import { SITE_URL } from "@/content/site";
import { breadcrumbs, JsonLd, NEGOCIO_ID, pageMetadata } from "@/content/seo";
import { WA_DIRECT_URL } from "@/lib/whatsapp";
import { PropuestaForm } from "@/components/empresas/PropuestaForm";
import { Faq, type Pregunta } from "@/components/sections/Closing";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHead } from "@/components/ui/Section";

const TITULO = "Acondicionamiento acústico para empresas e instituciones";
const DESCRIPCION =
  "Proyectos acústicos llave en mano para oficinas, salas de reunión, restaurantes, auditorios y colegios. Medición, render 3D, fabricación propia, instalación e informe final. Todo el país.";

export const metadata = pageMetadata({
  path: "/empresas",
  title: "Acústica para empresas: oficinas, restaurantes y auditorios",
  description: DESCRIPCION,
});

const PROBLEMAS = [
  [
    "Open space ruidosos",
    "Las conversaciones se cruzan, cuesta concentrarse y las llamadas se escuchan en todo el piso.",
  ],
  [
    "Videollamadas con eco",
    "Salas de reunión con paredes de vidrio y superficies duras: del otro lado se escucha mal.",
  ],
  [
    "Salones donde no se puede hablar",
    "En restaurantes y bares el ruido sube con cada mesa y los clientes tienen que gritar.",
  ],
  [
    "Aulas y auditorios poco claros",
    "La reverberación hace que la palabra pierda claridad a pocos metros del orador.",
  ],
] as const;

// Cada rubro va a tener su propia página (Fase 2 del plan de SEO).
const RUBROS = [
  [
    "Oficinas y coworkings",
    "Open space, puestos de trabajo y cabinas: menos ruido de fondo y más privacidad en las conversaciones.",
  ],
  [
    "Salas de reunión y videoconferencia",
    "Voz clara para los que están en la sala y para los que se conectan a distancia.",
  ],
  [
    "Restaurantes, bares y cafés",
    "Un salón donde se puede conversar sin levantar la voz, con paneles que acompañan la decoración.",
  ],
  [
    "Auditorios y salas de conferencias",
    "Inteligibilidad de la palabra en toda la sala, con o sin refuerzo de sonido.",
  ],
  [
    "Colegios, universidades e institutos",
    "Aulas, salas de música y espacios comunes donde se entiende al docente.",
  ],
  [
    "Productoras y canales de streaming",
    "Estudios de grabación y salas de transmisión con respuesta medida y estética para cámara.",
  ],
] as const;

const PASOS = [
  [
    "Relevamiento y medición",
    "Visitamos el espacio y medimos el tiempo de reverberación y el ruido de fondo. Si hay planos, partimos de ellos.",
  ],
  [
    "Propuesta técnica y económica",
    "Te presentamos la solución con render 3D, cantidades, materiales y presupuesto, lista para aprobar internamente.",
  ],
  [
    "Fabricación a medida",
    "Fabricamos los paneles en nuestro taller, con las medidas y los colores de tela que pida el proyecto.",
  ],
  [
    "Instalación coordinada",
    "Instalamos con nuestro equipo y nos coordinamos con tu arquitecto, constructora o responsable de mantenimiento.",
  ],
  [
    "Medición final e informe",
    "Volvemos a medir y te entregamos la documentación técnica que muestra el resultado.",
  ],
] as const;

const DIFERENCIALES = [
  [
    "Decisiones con datos",
    "Proponemos a partir de lo que miden los equipos, no de un catálogo.",
  ],
  [
    "Ves el resultado antes de invertir",
    "El render 3D muestra cómo queda el espacio antes de la aprobación.",
  ],
  [
    "Fabricación propia",
    "Medidas, colores y cantidades según el proyecto, no según lo que haya en stock.",
  ],
  [
    "Resultado verificado",
    "La medición final documenta la mejora frente a la situación inicial.",
  ],
] as const;

const PREGUNTAS_EMPRESAS: Pregunta[] = [
  [
    "¿Trabajan con empresas fuera de Santa Fe?",
    "Sí, hacemos proyectos en todo el país. La visita, la fabricación y la instalación se coordinan según el lugar y la escala de la obra.",
  ],
  [
    "¿Pueden trabajar junto a nuestro arquitecto o constructora?",
    "Sí. Nos sumamos al equipo de la obra y coordinamos con el estudio de arquitectura, la constructora o el área de mantenimiento. Si no tienen constructor, lo resolvemos nosotros.",
  ],
  [
    "¿Cómo se arma el presupuesto?",
    "A partir del relevamiento: superficie, uso del espacio, geometría, materiales existentes y el objetivo acústico. Con eso preparamos una propuesta con el detalle técnico y económico.",
  ],
  [
    "¿Cuánto tarda un proyecto?",
    "Depende de la superficie y de la cantidad de piezas a fabricar. Junto con la propuesta te pasamos un cronograma concreto.",
  ],
  [
    "¿Acondicionar es lo mismo que insonorizar?",
    "No. Acondicionar mejora cómo suena el sonido dentro del espacio (eco, reverberación, inteligibilidad). Insonorizar evita que el sonido entre o salga, y requiere intervenir paredes, puertas y ventanas. Evaluamos los dos problemas en el relevamiento.",
  ],
];

const jsonLd = {
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/empresas#servicio`,
      name: TITULO,
      serviceType: "Acondicionamiento acústico",
      description: DESCRIPCION,
      url: `${SITE_URL}/empresas`,
      provider: { "@id": NEGOCIO_ID },
      areaServed: { "@type": "Country", name: "Argentina" },
      audience: { "@type": "BusinessAudience" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Espacios",
        itemListElement: RUBROS.map(([nombre, texto]) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: nombre, description: texto },
        })),
      },
    },
    breadcrumbs([["Empresas", "/empresas"]]),
    {
      "@type": "FAQPage",
      mainEntity: PREGUNTAS_EMPRESAS.map(([pregunta, respuesta]) => ({
        "@type": "Question",
        name: pregunta,
        acceptedAnswer: { "@type": "Answer", text: respuesta },
      })),
    },
  ],
};

const vinetaClass =
  "flex gap-3.5 before:mt-2.5 before:size-1.5 before:flex-none before:rounded-full before:bg-accent";

export default function Empresas() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <Container className="grid items-center gap-12 pt-[clamp(40px,7vw,96px)] lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
        <div>
          <nav aria-label="Ruta" className="text-sm text-muted">
            <Link href="/" className="underline">
              Inicio
            </Link>{" "}
            / Empresas
          </nav>
          <div className="mt-8 eyebrow">Empresas e instituciones</div>
          <h1 className="mt-5.5 mb-6.5 text-[clamp(40px,4.6vw,64px)]">
            Acústica para empresas, de la medición a la obra terminada.
          </h1>
          <p className="lead">
            Oficinas, salas de reunión, restaurantes, auditorios y colegios.
            Medimos el espacio, diseñamos la solución, fabricamos los paneles y
            los instalamos, con un informe final que muestra el resultado.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#propuesta" className={buttonClass()}>
              Pedir una propuesta
            </a>
            <a
              href={WA_DIRECT_URL}
              target="_blank"
              rel="noopener"
              className={buttonClass({ variant: "ghost" })}
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
        <Image
          src={llaveEnMano}
          alt="Instalación nivelada de paneles acústicos grafito en un espacio de trabajo"
          sizes="(min-width: 1024px) 45vw, 100vw"
          placeholder="blur"
          preload
          className="aspect-[4/3] w-full rounded-card object-cover"
        />
      </Container>

      <Section id="problemas">
        <SectionHead
          eyebrow="Por qué importa"
          title="El ruido también es un problema del negocio."
          lead="Un espacio que suena mal cansa a los equipos, arruina reuniones y aleja clientes. Casi siempre tiene solución sin hacer obra pesada."
        />
        <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {PROBLEMAS.map(([titulo, texto]) => (
            <div key={titulo} className="flex min-w-0 flex-col gap-3 bg-bg p-7">
              <h3>{titulo}</h3>
              <p className="text-small text-muted">{texto}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="rubros">
        <SectionHead
          eyebrow="Dónde trabajamos"
          title="Soluciones según el tipo de espacio."
          lead="Cada rubro tiene un problema distinto. Partimos del uso que le da tu equipo y de lo que miden los equipos."
        />
        <ul className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
          {RUBROS.map(([titulo, texto]) => (
            <li key={titulo} className="min-w-0 border-t border-line py-7">
              <h3>{titulo}</h3>
              <p className="mt-3 text-small text-muted">{texto}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="como-trabajamos">
        <SectionHead
          eyebrow="Cómo trabajamos"
          title="Un proyecto, un solo responsable."
          lead="Nos hacemos cargo de todo el proceso, desde el diagnóstico hasta la verificación final."
        />
        <ol className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
          {PASOS.map(([titulo, texto], i) => (
            <li key={titulo} className="flex min-w-0 flex-col gap-3 bg-bg p-7">
              <span className="text-sm font-medium text-accent tabular-nums">
                0{i + 1}
              </span>
              <h3 className="text-xl">{titulo}</h3>
              <p className="text-small text-muted">{texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="por-que">
        <div className="grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <Image
            src={comercio}
            alt="Restaurante con paneles acústicos beige para reducir el ruido"
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="aspect-[4/3] w-full rounded-card object-cover object-[70%_50%]"
          />
          <div>
            <div className="eyebrow">Por qué Acústica Santa Fe</div>
            <h2 className="mt-4.5">
              Lo que se mide, lo que se usa y lo que se ve.
            </h2>
            <ul className="mt-10 grid gap-6">
              {DIFERENCIALES.map(([titulo, texto]) => (
                <li key={titulo} className={vinetaClass}>
                  <div>
                    <b className="block font-medium">{titulo}</b>
                    <span className="text-small text-muted">{texto}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="propuesta">
        <div className="grid gap-12 rounded-card bg-surface p-[clamp(24px,5vw,64px)] lg:grid-cols-[1fr_1.3fr] [&>*]:min-w-0">
          <div>
            <div className="eyebrow">Pedí una propuesta</div>
            <h2 className="mt-4.5">Contanos el proyecto.</h2>
            <p className="mt-6 lead">
              Con estos datos coordinamos el relevamiento y preparamos una
              propuesta técnica y económica.
            </p>
            <ul className="mt-8 grid gap-3 text-small">
              {[
                "Respuesta por WhatsApp o email",
                "Visita y medición del espacio",
                "Propuesta con render 3D",
              ].map((x) => (
                <li key={x} className={vinetaClass}>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <PropuestaForm />
        </div>
      </Section>

      <Faq
        preguntas={PREGUNTAS_EMPRESAS}
        titulo="Lo que nos preguntan las empresas."
      />
    </>
  );
}

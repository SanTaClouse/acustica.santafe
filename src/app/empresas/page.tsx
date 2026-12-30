import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import oficina from "@/assets/empresas-oficina.jpg";
import productora from "@/assets/empresas-productora.jpg";
import proyecto from "@/assets/empresas-proyecto.jpg";
import recepcion from "@/assets/empresas-recepcion.jpg";
import restaurante from "@/assets/empresas-restaurante.jpg";
import reunion from "@/assets/empresas-reunion.jpg";
import { SITE_URL } from "@/content/site";
import { breadcrumbs, JsonLd, NEGOCIO_ID, pageMetadata } from "@/content/seo";
import { WA_DIRECT_URL } from "@/lib/whatsapp";
import { PropuestaForm } from "@/components/empresas/PropuestaForm";
import { Faq, type Pregunta } from "@/components/sections/Closing";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHead } from "@/components/ui/Section";

const DESCRIPCION =
  "Proyectos acústicos llave en mano para oficinas, salas de reunión, restaurantes, auditorios y productoras. Medición, render 3D, fabricación, instalación e informe final. Todo el país.";

export const metadata = pageMetadata({
  path: "/empresas",
  title: "Acústica para empresas: oficinas, restaurantes y auditorios",
  description: DESCRIPCION,
});

// Renders ilustrativos, no obras de clientes.
const ESPACIOS: {
  titulo: string;
  texto: string;
  foto: StaticImageData;
  alt: string;
  encuadre?: string;
}[] = [
  {
    titulo: "Oficinas y salas de reunión",
    texto: "Menos ruido en el open space y videollamadas claras.",
    foto: reunion,
    alt: "Sala de reuniones con una nube acústica beige sobre la mesa",
    encuadre: "object-[50%_20%]",
  },
  {
    titulo: "Restaurantes y bares",
    texto: "Un salón donde se conversa sin levantar la voz.",
    foto: restaurante,
    alt: "Restaurante con nubes acústicas grafito suspendidas sobre las mesas",
  },
  {
    titulo: "Recepciones y atención",
    texto: "Un ambiente más calmo y conversaciones que se entienden.",
    foto: recepcion,
    alt: "Recepción corporativa con paneles acústicos detrás del mostrador",
  },
  {
    titulo: "Productoras y streaming",
    texto: "Voz limpia en el micrófono y una sala que suma en cámara.",
    foto: productora,
    alt: "Estudio de streaming de una productora con paneles negros y nubes en el techo",
  },
];

const PASOS = [
  ["Medición", "Relevamos el espacio y medimos su acústica."],
  ["Propuesta", "Render 3D, cantidades y presupuesto para aprobar."],
  ["Fabricación", "Paneles a medida, en los colores del proyecto."],
  ["Instalación", "Coordinada con tu arquitecto o constructora."],
  ["Verificación", "Medición final e informe técnico."],
] as const;

const PREGUNTAS_EMPRESAS: Pregunta[] = [
  [
    "¿Cómo se presupuesta?",
    "Con un relevamiento del espacio: superficie, uso y objetivo acústico. Con eso armamos una propuesta con render 3D, cantidades, presupuesto y cronograma, para que la aprueben antes de fabricar.",
  ],
  [
    "¿Trabajan con nuestro arquitecto o constructora?",
    "Sí. Nos sumamos al equipo de la obra con el render, las cantidades y la ubicación de cada pieza. Si no tienen constructor, coordinamos la obra nosotros.",
  ],
  [
    "¿Los paneles van a combinar con el diseño del lugar?",
    "Sí. Definimos formas, colores y ubicación junto con el diseño del espacio, y antes de fabricar ven el render 3D. Pueden pasar casi desapercibidos o ser parte de la decoración.",
  ],
  [
    "¿Cuánto tarda un proyecto?",
    "Depende de la superficie y de las piezas a fabricar. El cronograma viene por escrito con la propuesta, y la instalación se coordina con ustedes para afectar lo menos posible la actividad.",
  ],
  [
    "¿Cómo sabemos que funcionó?",
    "Porque lo medimos. Comparamos la medición inicial con la final y les entregamos un informe técnico con los resultados.",
  ],
  [
    "¿Trabajan en auditorios y salones?",
    "Sí. En espacios grandes, la reverberación hace que la palabra no se entienda aunque el sonido esté fuerte. Medimos el recinto y proponemos un tratamiento para que la palabra se entienda, sin cambiar el carácter del lugar.",
  ],
  [
    "¿Trabajan fuera de Santa Fe?",
    "Sí, en todo el país. La visita, la fabricación y la instalación se coordinan según el lugar y la escala de la obra.",
  ],
];

const jsonLd = {
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/empresas#servicio`,
      name: "Acondicionamiento acústico para empresas e instituciones",
      serviceType: "Acondicionamiento acústico",
      description: DESCRIPCION,
      url: `${SITE_URL}/empresas`,
      provider: { "@id": NEGOCIO_ID },
      areaServed: { "@type": "Country", name: "Argentina" },
      audience: { "@type": "BusinessAudience" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Espacios",
        itemListElement: ESPACIOS.map((e) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: e.titulo,
            description: e.texto,
          },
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

export default function Empresas() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <Container className="grid items-center gap-12 pt-[clamp(40px,7vw,96px)] lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <div>
          <nav aria-label="Ruta" className="text-sm text-muted">
            <Link href="/" className="underline">
              Inicio
            </Link>{" "}
            / Empresas
          </nav>
          <div className="mt-8 eyebrow">Empresas e instituciones</div>
          <h1 className="mt-5.5 mb-6.5 text-[clamp(40px,4.6vw,64px)]">
            Acústica para empresas, de la medición a la obra.
          </h1>
          <p className="lead">
            Nos encargamos de todo el proyecto y verificamos el resultado con
            una medición final.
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
          src={oficina}
          alt="Oficina open space con nubes acústicas grises y petróleo sobre los puestos de trabajo"
          sizes="(min-width: 1024px) 55vw, 100vw"
          placeholder="blur"
          preload
          className="aspect-[3/2] w-full rounded-card object-cover"
        />
      </Container>

      <Section id="espacios">
        <SectionHead
          eyebrow="Dónde trabajamos"
          title="Cada espacio, su solución."
          lead="También auditorios, colegios y clínicas. Contanos tu caso."
        />
        <ul className="sm:gap-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {ESPACIOS.map((e) => (
            <li key={e.titulo} className="min-w-0">
              <Image
                src={e.foto}
                alt={e.alt}
                sizes="(min-width: 1024px) 25vw, 50vw"
                placeholder="blur"
                className={`aspect-[4/5] w-full rounded-card object-cover ${e.encuadre ?? ""}`}
              />
              <h3 className="sm:mt-5 sm:text-xl mt-4 text-lg">{e.titulo}</h3>
              <p className="mt-2 text-small text-muted">{e.texto}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="como-trabajamos">
        <div className="grid items-center gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <div className="eyebrow">Cómo trabajamos</div>
            <h2 className="mt-4.5">Un proyecto, un solo responsable.</h2>
            <ol className="mt-10 border-t border-line">
              {PASOS.map(([titulo, texto], i) => (
                <li
                  key={titulo}
                  className="sm:grid-cols-[2.5rem_9rem_1fr] grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-4.5"
                >
                  <span className="text-sm font-medium text-accent tabular-nums">
                    0{i + 1}
                  </span>
                  <b className="font-medium">{titulo}</b>
                  <span className="sm:col-start-3 col-start-2 text-small text-muted">
                    {texto}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <Image
            src={proyecto}
            alt="Notebook con el render 3D de un proyecto acústico, plano y muestrario de telas"
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            className="aspect-[3/2] w-full rounded-card object-cover"
          />
        </div>
      </Section>

      <Section id="propuesta">
        <div className="grid gap-12 rounded-card bg-surface p-[clamp(24px,5vw,64px)] lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0">
          <div>
            <div className="eyebrow">Pedí una propuesta</div>
            <h2 className="mt-4.5">Contanos el proyecto.</h2>
            <p className="mt-6 lead">
              Completá lo que sepas. Con eso coordinamos la visita.
            </p>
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

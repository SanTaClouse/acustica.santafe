import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import comercio from "@/assets/espacio-comercio.jpg";
import estudio from "@/assets/espacio-estudio.jpg";
import streaming from "@/assets/espacio-streaming.jpg";
import homeStudio from "@/assets/home-studio.jpg";
import { RUBROS } from "@/content/rubros";
import { WA_DIRECT_URL } from "@/lib/whatsapp";
import { Section, SectionHead } from "@/components/ui/Section";

// La puerta de la home a cada página por rubro. Renders ilustrativos.
const ESPACIOS: {
  href: string;
  titulo: string;
  texto: string;
  foto: StaticImageData;
  alt: string;
  encuadre: string;
}[] = [
  {
    href: RUBROS.estudios.path,
    titulo: "Estudios de grabación",
    texto: "Control rooms y salas de toma con una respuesta medida.",
    foto: estudio,
    alt: "Control room con paneles grafito detrás de los monitores, nube acústica en el techo y trampas de graves en las esquinas",
    encuadre: "object-[50%_50%]",
  },
  {
    href: RUBROS.streaming.path,
    titulo: "Salas de streaming",
    texto: "Voz limpia en el micrófono y un set que se ve bien en cámara.",
    foto: streaming,
    alt: "Sala de streaming con paneles petróleo y arena detrás del escritorio, vista desde atrás de la cámara",
    encuadre: "object-[40%_50%]",
  },
  {
    href: RUBROS.homeStudio.path,
    titulo: "Home studio",
    texto: "Kits y paneles para grabar y mezclar en casa.",
    foto: homeStudio,
    alt: "Home studio con tres paneles acústicos grafito detrás de los monitores",
    encuadre: "object-[50%_40%]",
  },
  {
    href: "/empresas",
    titulo: "Empresas y comercios",
    texto: "Oficinas, restaurantes y auditorios, de la medición a la obra.",
    foto: comercio,
    alt: "Restaurante con paneles acústicos beige para reducir el ruido",
    encuadre: "object-[70%_50%]",
  },
];

export function Spaces() {
  return (
    <Section id="espacios">
      <SectionHead
        eyebrow="Soluciones por espacio"
        title="¿Qué espacio tenés?"
        lead="Cada recinto tiene un problema distinto. Elegí el tuyo y te mostramos cómo lo resolvemos."
      />
      <ul className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {ESPACIOS.map((e) => (
          <li key={e.href} className="min-w-0">
            <Link href={e.href} className="group block">
              <Image
                src={e.foto}
                alt={e.alt}
                sizes="(min-width: 981px) 25vw, (min-width: 721px) 50vw, 100vw"
                placeholder="blur"
                className={`aspect-[4/3] w-full rounded-card object-cover ${e.encuadre}`}
              />
              <h3 className="mt-5">{e.titulo}</h3>
              <p className="mt-2 text-small text-muted">{e.texto}</p>
              <span className="mt-3 inline-block text-[13px] font-medium text-accent group-hover:underline">
                Ver soluciones →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-12 text-small text-muted">
        ¿Sala de ensayo, aula, auditorio o un problema de ruido con el vecino?{" "}
        <a
          href={WA_DIRECT_URL}
          target="_blank"
          rel="noopener"
          className="font-medium text-fg underline"
        >
          Contanos tu caso
        </a>
        .
      </p>
    </Section>
  );
}

import Link from "next/link";
import { WA_DIRECT_URL } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";
import { FotoFabricante } from "@/components/ui/FotoFabricante";

export function PaginaCabecera({
  nombre,
  titulo,
  lead,
  ancla,
  accion,
  foto,
  alt,
  whatsapp = WA_DIRECT_URL,
}: {
  nombre: string;
  titulo: string;
  lead: string;
  ancla: string;
  accion: string;
  foto: string;
  alt: string;
  whatsapp?: string;
}) {
  return (
    <Container className="grid items-center gap-12 pt-[clamp(40px,7vw,96px)] lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
      <div>
        <nav aria-label="Ruta" className="text-sm text-muted">
          <Link href="/" className="underline">
            Inicio
          </Link>{" "}
          / {nombre}
        </nav>
        <h1 className="mt-8 mb-6.5 text-[clamp(40px,4.6vw,64px)]">{titulo}</h1>
        <p className="lead">{lead}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={ancla} className={buttonClass()}>
            {accion}
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener"
            className={buttonClass({ variant: "ghost" })}
          >
            Hablar por WhatsApp
          </a>
        </div>
      </div>
      <FotoFabricante
        src={foto}
        alt={alt}
        sizes="(min-width: 1024px) 55vw, 100vw"
        preload
      />
    </Container>
  );
}

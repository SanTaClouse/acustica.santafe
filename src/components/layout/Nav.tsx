import Link from "next/link";
import { RUBROS } from "@/content/rubros";
import { LogoHorizontal } from "@/components/brand/LogoHorizontal";
import { CartButton } from "@/components/cart/CartButton";
import { Container } from "@/components/ui/Container";

// Rutas absolutas ("/#seccion") para que funcionen desde cualquier página.
// No entran más en 981 px; home studio y a medida quedan en la home y el pie, y el contacto en el botón de WhatsApp y el pie.
const LINKS = [
  ["/#servicios", "Proyectos"],
  ["/#productos", "Productos"],
  ["/aislacion", "Aislación"],
  [RUBROS.estudios.path, "Estudios"],
  [RUBROS.streaming.path, "Streaming"],
  [RUBROS.iglesias.path, "Iglesias"],
  ["/empresas", "Empresas"],
  ["/#nosotros", "Nosotros"],
] as const;

export function Nav() {
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 border-b border-line bg-bg/88 backdrop-blur-[10px]">
      <Container className="flex h-18 items-center justify-between gap-5">
        <Link
          href="/"
          aria-label="Acústica Santa Fe, inicio"
          className="text-fg"
        >
          <LogoHorizontal className="w-[124px] min-[360px]:w-[150px]" />
        </Link>
        {/* Los enlaces aparecen desde 981 px: por debajo no entran junto al logo y el botón. */}
        <nav
          aria-label="Secciones"
          className="hidden gap-3.5 text-sm font-medium whitespace-nowrap lg:flex min-[1200px]:gap-7"
        >
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="text-muted hover:text-fg">
              {label}
            </Link>
          ))}
        </nav>
        <CartButton />
      </Container>
    </header>
  );
}

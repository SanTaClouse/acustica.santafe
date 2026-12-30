import { getImageProps } from "next/image";
import heroMobile from "@/assets/hero-mobile.jpg";
import hero from "@/assets/hero.jpg";
import { ProyectoCta } from "@/components/cart/AddToCart";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/Container";

// Render ilustrativo (no es una obra de un cliente). En mobile el texto va sobre
// el color de la pared y la foto vertical debajo; en desktop, la panorámica de
// fondo con el titular sobre la pared libre de la izquierda.
// La foto es clara en los dos temas, así que el texto va siempre en grafito.
const ALT =
  "Estudio de streaming con paneles acústicos color petróleo detrás de la mesa de grabación";

// Con <picture> (una foto por pantalla) `preload` no sirve: precargaría las
// dos. fetchPriority adelanta la que el navegador elige, que es el LCP.
function HeroImage() {
  const comun = {
    alt: ALT,
    fill: true,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  } as const;
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...comun, src: hero });
  const { props: mobile } = getImageProps({ ...comun, src: heroMobile });
  return (
    <div className="relative order-last aspect-[4/5] w-full lg:absolute lg:inset-0 lg:aspect-auto">
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktop} />
        <img
          {...mobile}
          alt={ALT}
          className="object-cover object-bottom lg:object-[30%_50%]"
        />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 hero-shade" />
    </div>
  );
}

// El H1 lleva lo que se busca en Google; el lema de marca queda en el footer.
export function Hero() {
  return (
    <div className="relative flex flex-col overflow-hidden bg-[#efe9e0] text-[#1d1f21] lg:min-h-[min(72vh,720px)] lg:flex-row lg:items-center">
      <HeroImage />
      <Container className="relative z-10 w-full pt-[clamp(40px,7vw,96px)] pb-8 lg:pb-[clamp(40px,7vw,96px)]">
        <div className="eyebrow text-[#1d1f21]/70">
          Fabricación propia · Envíos a todo el país
        </div>
        <h1 className="mt-5.5 mb-6.5 max-w-[13ch]">
          Paneles acústicos a medida.
        </h1>
        <p className="max-w-[46ch] text-[clamp(18px,1.7vw,21px)] text-[#1d1f21]/80">
          Vamos a tu espacio, lo medimos, lo proyectamos en 3D y fabricamos todo
          lo necesario. Para estudios, salas, comercios y oficinas.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ProyectoCta />
          <a
            href="#productos"
            className={buttonClass({ variant: "ink-ghost" })}
          >
            Ver productos
          </a>
        </div>
      </Container>
    </div>
  );
}

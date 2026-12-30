import Image from "next/image";
import { cn } from "@/lib/cn";

// Las fotos del catálogo del proveedor siempre se rotulan: no son obras propias.
export function FotoFabricante({
  src,
  alt,
  sizes = "(min-width: 768px) 50vw, 100vw",
  preload,
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <figure className="min-w-0">
      <div
        className={cn(
          "relative aspect-[3/2] overflow-hidden rounded-card bg-surface",
          className,
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2 text-xs text-muted">
        Imagen ilustrativa del fabricante
      </figcaption>
    </figure>
  );
}

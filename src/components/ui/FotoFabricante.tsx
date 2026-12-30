import Image from "next/image";
import { cn } from "@/lib/cn";

// Fotos del catálogo del proveedor, con su autorización. No presentarlas como obras propias.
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
    <div
      className={cn(
        "relative aspect-[3/2] min-w-0 overflow-hidden rounded-card bg-surface",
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
  );
}

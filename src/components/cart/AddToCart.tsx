"use client";

import { serviceItem } from "@/lib/cart";
import { buttonClass } from "@/components/ui/button";
import { cart } from "./cart-store";

export function AddServiceButton({
  id,
  nombre,
  detalle,
  texto = "Agregar a mi consulta",
}: {
  id: string;
  nombre: string;
  detalle?: string;
  texto?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => cart.add(serviceItem(id, nombre, detalle))}
      className={buttonClass()}
    >
      {texto}
    </button>
  );
}

// Hero: suma el proyecto y abre el panel para contar el caso.
export function ProyectoCta() {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        cart.add(
          serviceItem(
            "proyecto",
            "Proyecto acústico",
            "Medición, diseño 3D y fabricación",
          ),
        );
        cart.open();
      }}
      className={buttonClass({ variant: "ink" })}
    >
      Contanos tu proyecto
    </button>
  );
}

// Banda de productoras: suma el proyecto, fija el tipo de espacio y abre el panel.
export function StreamingCta() {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        cart.setEspacio("Sala de streaming");
        cart.add(
          serviceItem(
            "streaming",
            "Proyecto sala de streaming",
            "Consulta para productora",
          ),
        );
        cart.open();
      }}
      className={buttonClass({ variant: "light" })}
    >
      Consultar por una sala de streaming
    </button>
  );
}

"use client";

import type { ReactNode } from "react";
import { serviceItem } from "@/lib/cart";
import { buttonClass, type ButtonVariant } from "@/components/ui/button";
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

// Suma el proyecto y abre el panel para contar el caso. Las páginas por rubro
// además fijan el tipo de espacio.
const PROYECTO = {
  id: "proyecto",
  nombre: "Proyecto acústico",
  detalle: "Medición, diseño 3D y fabricación",
};

export function ProyectoCta({
  item = PROYECTO,
  espacio,
  variant = "ink",
  children = "Contanos tu proyecto",
}: {
  item?: { id: string; nombre: string; detalle: string };
  espacio?: string;
  variant?: ButtonVariant;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        if (espacio) cart.setEspacio(espacio);
        cart.add(serviceItem(item.id, item.nombre, item.detalle));
        cart.open();
      }}
      className={buttonClass({ variant })}
    >
      {children}
    </button>
  );
}

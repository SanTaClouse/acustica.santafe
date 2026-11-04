"use client";

import type { ReactNode } from "react";
import { serviceItem } from "@/lib/cart";
import { buttonClass, type ButtonVariant } from "@/components/ui/button";
import { cart } from "./cart-store";

export function AddServiceButton({
  id,
  nombre,
}: {
  id: string;
  nombre: string;
}) {
  return (
    <button
      type="button"
      onClick={() => cart.add(serviceItem(id, nombre))}
      className={buttonClass()}
    >
      Agregar a mi consulta
    </button>
  );
}

// Páginas por rubro: suma el proyecto, fija el tipo de espacio y abre el panel.
export function ProyectoCta({
  item,
  espacio,
  variant,
  children,
}: {
  item: { id: string; nombre: string; detalle: string };
  espacio: string;
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        cart.setEspacio(espacio);
        cart.add(serviceItem(item.id, item.nombre, item.detalle));
        cart.open();
      }}
      className={buttonClass({ variant })}
    >
      {children}
    </button>
  );
}

"use client";

import { track } from "@vercel/analytics";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { ESPACIOS_EMPRESA, PLAZOS } from "@/content/site";
import {
  buildPropuestaMessage,
  type PropuestaForm as Form,
} from "@/lib/empresas";
import { buildWaUrl } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/button";
import { controlClass, labelClass } from "@/components/ui/field";

const VACIO: Form = {
  empresa: "",
  nombre: "",
  email: "",
  ciudad: "",
  espacio: ESPACIOS_EMPRESA[0],
  superficie: "",
  plazo: "",
  nota: "",
};

// Pedido de propuesta para empresas. El sitio es estático, así que el pedido
// sale por WhatsApp ya redactado; la validación es la nativa del navegador.
export function PropuestaForm() {
  const [form, setForm] = useState(VACIO);
  const [enviado, setEnviado] = useState<string | null>(null);

  const field = (key: keyof Form) => ({
    id: `p-${key}`,
    name: key,
    value: form[key],
    onChange: (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => setForm((f) => ({ ...f, [key]: e.target.value })),
    className: controlClass,
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const url = buildWaUrl(buildPropuestaMessage(form));
    track("Propuesta empresa", { espacio: form.espacio });
    window.open(url, "_blank", "noopener");
    setEnviado(url);
  }

  const label = (key: keyof Form, texto: string) => (
    <label htmlFor={`p-${key}`} className={labelClass}>
      {texto}
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="sm:grid-cols-2 grid gap-4">
      <div>
        {label("empresa", "Empresa o institución")}
        <input required autoComplete="organization" {...field("empresa")} />
      </div>
      <div>
        {label("ciudad", "Ciudad")}
        <input
          required
          autoComplete="address-level2"
          placeholder="Ej.: Rosario"
          {...field("ciudad")}
        />
      </div>
      <div>
        {label("nombre", "Tu nombre")}
        <input required autoComplete="name" {...field("nombre")} />
      </div>
      <div>
        {label("email", "Email (opcional)")}
        <input type="email" autoComplete="email" {...field("email")} />
      </div>
      <div className="sm:col-span-2">
        {label("espacio", "Tipo de espacio")}
        <select {...field("espacio")}>
          {ESPACIOS_EMPRESA.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        {label("superficie", "Superficie en m² (opcional)")}
        <input
          type="number"
          inputMode="numeric"
          min={1}
          {...field("superficie")}
        />
      </div>
      <div>
        {label("plazo", "Plazo (opcional)")}
        <select {...field("plazo")}>
          <option value="">Sin indicar</option>
          {PLAZOS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        {label("nota", "Detalle (opcional)")}
        <textarea
          rows={4}
          placeholder="Ambientes, qué problema notan, si hay planos…"
          {...field("nota")}
        />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className={buttonClass()}>
          Pedir propuesta por WhatsApp
        </button>
        <p role="status" className="mt-3 text-sm text-muted">
          {enviado ? (
            <>
              Se abrió WhatsApp con tu pedido. Si no se abrió,{" "}
              <a
                href={enviado}
                target="_blank"
                rel="noopener"
                className="underline"
              >
                tocá acá
              </a>
              .
            </>
          ) : (
            "Se abre WhatsApp con el pedido ya escrito."
          )}
        </p>
      </div>
    </form>
  );
}

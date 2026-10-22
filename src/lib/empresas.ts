export type PropuestaForm = {
  empresa: string;
  nombre: string;
  cargo: string;
  email: string;
  ciudad: string;
  espacio: string;
  superficie: string;
  etapa: string;
  plazo: string;
  nota: string;
};

// Pedido de propuesta de /empresas. Los campos opcionales vacíos se omiten.
export function buildPropuestaMessage(form: PropuestaForm): string {
  const v = Object.fromEntries(
    Object.entries(form).map(([k, x]) => [k, x.trim()]),
  ) as PropuestaForm;
  const contacto = v.cargo ? `${v.nombre} (${v.cargo})` : v.nombre;
  const lineas = [
    "Hola, Acústica Santa Fe. Quiero pedir una propuesta para un proyecto.",
    `Empresa: ${v.empresa}`,
    `Contacto: ${contacto}`,
  ];
  if (v.email) lineas.push(`Email: ${v.email}`);
  lineas.push(`Ciudad: ${v.ciudad}`, "", `Tipo de espacio: ${v.espacio}`);
  if (v.superficie) lineas.push(`Superficie aproximada: ${v.superficie} m²`);
  if (v.etapa) lineas.push(`Etapa: ${v.etapa}`);
  if (v.plazo) lineas.push(`Plazo: ${v.plazo}`);
  if (v.nota) lineas.push("", `Detalle: ${v.nota}`);
  lineas.push("", "Enviado desde acusticasantafe.com/empresas");
  return lineas.join("\n");
}

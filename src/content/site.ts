export const SITE_URL = "https://acusticasantafe.com";
export const SITE_NAME = "Acústica Santa Fe";
// Título y descripción para Google: el término que más se busca ("paneles
// acústicos") va primero. ~60 y ~155 caracteres para que no se corten.
export const SITE_TITLE =
  "Paneles acústicos a medida y acondicionamiento | Acústica Santa Fe";
export const SITE_DESCRIPTION =
  "Fabricamos paneles acústicos a medida y acondicionamos estudios, salas de streaming, oficinas y comercios. Medición, diseño e instalación. Envíos a todo el país.";

// El 9 después del 54 es obligatorio en wa.me para celulares argentinos.
export const WHATSAPP = "5493424639480";
export const WHATSAPP_DISPLAY = "+54 9 342 463-9480";
export const WA_DIRECT_MESSAGE = "Hola, vengo de la web.";

export const INSTAGRAM_URL = "https://instagram.com/acustica.santafe";
export const INSTAGRAM_HANDLE = "@acustica.santafe";

export const TIPOS_DE_ESPACIO = [
  "Sala de streaming",
  "Estudio de grabación",
  "Home studio",
  "Sala de ensayo",
  "Comercio u oficina",
  "Otro",
] as const;

// Formulario de /empresas.
export const ESPACIOS_EMPRESA = [
  "Oficinas y coworking",
  "Salas de reunión y videoconferencia",
  "Restaurante, bar o café",
  "Auditorio o sala de conferencias",
  "Colegio, universidad o instituto",
  "Productora o canal de streaming",
  "Otro",
] as const;
export const ETAPAS_OBRA = [
  "Obra nueva",
  "Remodelación",
  "Espacio en uso",
] as const;
export const PLAZOS = [
  "Lo antes posible",
  "1 a 3 meses",
  "3 a 6 meses",
  "A definir",
] as const;

// Tela que muestran las tarjetas al cargar (debe existir en products.json).
export const TELA_POR_DEFECTO = "grafito";

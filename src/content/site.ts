export const SITE_URL = "https://acusticasantafe.com";
export const SITE_NAME = "Acústica Santa Fe";
// Título y descripción para Google: el término que más se busca ("paneles
// acústicos") va primero. ~60 y ~155 caracteres para que no se corten.
export const SITE_TITLE =
  "Paneles acústicos a medida y acondicionamiento | Acústica Santa Fe";
export const SITE_DESCRIPTION =
  "Fabricamos paneles acústicos a medida y acondicionamos estudios, salas de streaming, oficinas y comercios. Medición, diseño e instalación. Envíos a todo el país.";

// El 9 después del 54 es obligatorio en wa.me para celulares argentinos.
export const WHATSAPP = "5493424683441";
export const WHATSAPP_DISPLAY = "+54 9 342 468-3441";
export const WA_DIRECT_MESSAGE = "Hola, vengo de la web.";

export const INSTAGRAM_URL = "https://instagram.com/acustica.santafe";
export const INSTAGRAM_HANDLE = "@acustica.santafe";

export const TIPOS_DE_ESPACIO = [
  "Sala de streaming",
  "Estudio de grabación",
  "Home studio",
  "Sala de ensayo",
  "Iglesia o templo",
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
export const PLAZOS = [
  "Lo antes posible",
  "1 a 3 meses",
  "3 a 6 meses",
  "A definir",
] as const;

// Tela que muestran las tarjetas al cargar (debe existir en products.json).
// Un producto con "telaFoto" arranca con esa, para que coincida con la foto.
export const TELA_POR_DEFECTO = "grafito";

// Opción extra de los packs y kits ("mix": true en products.json): piezas de
// varios colores que se definen por WhatsApp. El hex es el de la ilustración.
export const TELA_MIX = { id: "mix", nombre: "Mix a elección", hex: "#3A3D40" };

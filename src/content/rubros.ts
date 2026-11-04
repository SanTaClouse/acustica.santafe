import type { StaticImageData } from "next/image";
import estudio from "@/assets/espacio-estudio.jpg";
import homeStudio from "@/assets/home-studio.jpg";
import medicion from "@/assets/servicio-asesoramiento.jpg";
import streaming from "@/assets/streaming-band.jpg";
import { NO_AISLAN, type Pregunta } from "@/components/sections/Closing";
import type { TIPOS_DE_ESPACIO } from "./site";

// Una página por rubro (/empresas tiene la suya, con formulario). Cada público
// pide otro tono: el estudio quiere datos, la productora quiere verse bien en
// cámara, el home studio quiere saber qué comprar. Las fotos son renders
// ilustrativos: reemplazarlas por obras reales en cuanto las haya.
export type Rubro = {
  path: string;
  nombre: string; // migas de pan y enlaces entre rubros
  espacio: (typeof TIPOS_DE_ESPACIO)[number]; // preselecciona "Tipo de espacio"
  seo: { title: string; description: string };
  eyebrow: string;
  titulo: string;
  bajada: string;
  foto: { src: StaticImageData; alt: string; encuadre?: string };
  problemas: { titulo: string; texto: string }[];
  productos: { titulo: string; lead: string; ids: string[] };
  pasos: { titulo: string; lista: [titulo: string, texto: string][] };
  medicion?: boolean; // muestra el bloque del RT60
  preguntas: Pregunta[];
  cta: {
    titulo: string;
    texto: string;
    boton: string;
    // Ítem que el botón suma a "Mi consulta".
    item: { id: string; nombre: string; detalle: string };
  };
};

export const RUBROS = {
  estudios: {
    path: "/estudios-de-grabacion",
    nombre: "Estudios de grabación",
    espacio: "Estudio de grabación",
    seo: {
      title: "Acústica para estudios de grabación y control rooms",
      description:
        "Control rooms y salas de toma con respuesta medida: RT60, modos y primeras reflexiones. Trampas de graves, absorbentes y difusores de fabricación propia.",
    },
    eyebrow: "Estudios de grabación",
    titulo: "Acústica para estudios de grabación, medida y verificada.",
    bajada:
      "Control rooms y salas de toma con una respuesta que se puede medir. Partimos de los datos de tu sala y terminamos con una medición final que lo demuestra.",
    foto: {
      src: estudio,
      alt: "Control room con paneles grafito detrás de los monitores, nube acústica en el techo y trampas de graves en las esquinas",
    },
    problemas: [
      {
        titulo: "Graves que cambian según dónde te parás",
        texto:
          "Los modos de la sala inflan o cancelan frecuencias en cada punto. Los medimos y los controlamos con trampas de graves en las esquinas y en los puntos de presión.",
      },
      {
        titulo: "Primeras reflexiones que borran la imagen estéreo",
        texto:
          "Paredes laterales y techo devuelven el sonido casi junto con el directo. Las tratamos en los puntos exactos para que la mezcla se traduzca fuera del estudio.",
      },
      {
        titulo: "Una sala de toma muerta o con eco",
        texto:
          "Absorber todo deja la sala sin vida; no tratarla deja un eco metálico. Combinamos absorción y difusión según lo que grabás.",
      },
      {
        titulo: "Ruido que entra o se escapa",
        texto:
          "Los paneles no aíslan. Si el problema es de aislamiento, lo medimos y te decimos qué obra hace falta antes de gastar en tratamiento.",
      },
    ],
    productos: {
      titulo: "Lo que usamos en un estudio.",
      lead: "Fabricación propia, en la medida y el color de tu sala. Sumalos a tu consulta y te pasamos el presupuesto.",
      ids: [
        "trampa-graves",
        "panel-absorbente",
        "difusor",
        "nube-techo",
        "panel-movil",
      ],
    },
    pasos: {
      titulo: "De la medición al informe final.",
      lista: [
        [
          "Medimos la sala",
          "Tiempos de reverberación, modos normales y ruido de fondo, en la posición de escucha y en la de toma.",
        ],
        [
          "Diseñamos el tratamiento",
          "Cantidades, ubicación exacta y render 3D, con el objetivo acústico por escrito.",
        ],
        [
          "Fabricamos e instalamos",
          "Paneles y trampas a medida, instalados por nosotros o junto a tu equipo.",
        ],
        [
          "Verificamos",
          "Medimos de nuevo, ajustamos y te entregamos el antes y después.",
        ],
      ],
    },
    medicion: true,
    preguntas: [
      [
        "¿Miden antes de recomendar el tratamiento?",
        "Sí, y es lo que recomendamos. Medimos tiempos de reverberación, modos y ruido de fondo en la posición de escucha y en la de toma. Con eso definimos qué piezas van, cuántas y dónde, y al final volvemos a medir para comparar el antes y el después.",
      ],
      [
        "¿Qué espesor necesito?",
        "Depende de hasta qué frecuencia haya que controlar. Un panel fino trabaja sobre medios y agudos; cuanto más grueso y más separado de la pared, más graves absorbe. Para los modos más bajos van trampas de graves en las esquinas. Lo definimos con la medición.",
      ],
      [
        "¿Conviene absorber o difundir?",
        "Las dos cosas, cada una en su lugar. En el control room se absorben las primeras reflexiones y los graves, y la pared trasera se difunde para que la sala no quede muerta. En la sala de toma, la proporción depende de lo que grabás: una batería y una voz no piden lo mismo.",
      ],
      [
        "¿Trabajan sobre un estudio ya armado?",
        "Sí. Medimos cómo está hoy, conservamos lo que funciona y corregimos lo que falta, sin rehacer lo que no hace falta.",
      ],
      ["¿Los paneles aíslan el sonido?", NO_AISLAN],
      [
        "¿Trabajan con estudios fuera de Santa Fe?",
        "Sí. Los productos se envían a todo el país; la medición y la instalación son presenciales y se coordinan según la ciudad y la escala del proyecto.",
      ],
    ],
    cta: {
      titulo: "¿Armás o mejorás un estudio?",
      texto:
        "Contanos la sala, sus medidas y qué grabás o mezclás. Te respondemos por WhatsApp con los próximos pasos.",
      boton: "Consultar por mi estudio",
      item: {
        id: "estudio",
        nombre: "Proyecto estudio de grabación",
        detalle: "Consulta para estudio",
      },
    },
  },

  streaming: {
    path: "/salas-de-streaming",
    nombre: "Salas de streaming",
    espacio: "Sala de streaming",
    seo: {
      title: "Acústica para salas de streaming y podcast",
      description:
        "Salas de streaming y podcast con la voz limpia en el micrófono y un set que se ve bien en cámara. Kits, paneles con diseño, nubes de techo e instalación.",
    },
    eyebrow: "Salas de streaming y podcast",
    titulo: "Salas de streaming que suenan bien y se ven mejor.",
    bajada:
      "Voz limpia en el micrófono, sin eco ni rebote entre invitados, y un fondo que suma en cámara. Para productoras, canales y creadores.",
    foto: {
      src: streaming,
      alt: "Estudio de productora audiovisual con paneles acústicos grafito, cámara y luz LED",
      encuadre: "object-[88%_50%]",
    },
    problemas: [
      {
        titulo: "La voz suena a habitación",
        texto:
          "Paredes lisas y vidrio hacen que el micrófono capte la sala. Con absorción en los puntos justos, la voz queda seca y cercana.",
      },
      {
        titulo: "Varios micrófonos, mucho rebote",
        texto:
          "Con dos o más voces, cada micrófono capta a los demás con retardo. Tratamos la sala para que cada voz quede limpia en su canal.",
      },
      {
        titulo: "Un fondo que no dice nada",
        texto:
          "Los paneles son parte de la escenografía: colores de tu marca, hexágonos, triángulos o una imagen impresa en la tela.",
      },
      {
        titulo: "Ruido de la calle o del edificio",
        texto:
          "Si entra ruido, el tratamiento no alcanza. Lo evaluamos en el diagnóstico y coordinamos la obra con tu constructor o el nuestro.",
      },
    ],
    productos: {
      titulo: "Para el set y para el micrófono.",
      lead: "Elegí kits armados o piezas sueltas en los colores de tu marca. Sumalos a tu consulta y te pasamos el presupuesto.",
      ids: [
        "kit-streaming",
        "kit-podcast",
        "panel-hexagonal",
        "panel-imagen",
        "panel-absorbente",
        "nube-techo",
      ],
    },
    pasos: {
      titulo: "Sin frenar la producción.",
      lista: [
        [
          "Diagnóstico del local",
          "Medimos el espacio y definimos cuántas voces, cámaras y sets va a tener.",
        ],
        [
          "Diseño y render",
          "Ves cómo queda en cámara antes de fabricar, con los colores de tu marca.",
        ],
        [
          "Fabricación e instalación",
          "Coordinamos con tu constructor o el nuestro, con fechas acordadas.",
        ],
        ["Medición final", "Medimos el resultado y te entregamos el informe."],
      ],
    },
    preguntas: [
      [
        "¿Alcanza con un kit o necesito un proyecto?",
        "Para un set de una o dos personas en una sala chica, un kit suele alcanzar. Para una productora con varios sets, cámaras o público, conviene el proyecto con diagnóstico: evita tratar de más en un lugar y de menos en otro.",
      ],
      [
        "¿Dónde van los paneles?",
        "Primero, en la pared detrás de quien habla: es la que el micrófono tiene enfrente y la que sale en cámara. Después, en el techo sobre la mesa y en las paredes laterales, sobre todo si hay vidrio o superficies lisas.",
      ],
      [
        "¿Puedo usar los colores de mi marca?",
        "Sí. Fabricamos en varios colores de tela y combinamos formas y piezas para armar el fondo. Si tu marca tiene un color propio, consultanos y buscamos el más cercano. En un proyecto, antes de fabricar ves un render de cómo queda el set.",
      ],
      [
        "¿Hay que frenar la producción para instalar?",
        "No. Fabricamos con las medidas ya tomadas y coordinamos la instalación en fechas acordadas con vos, para no cortar la grilla.",
      ],
      ["¿Los paneles aíslan el ruido de afuera?", NO_AISLAN],
      [
        "¿Trabajan con productoras fuera de Santa Fe?",
        "Sí, en todo el país. Los kits y paneles se envían, y los proyectos se coordinan según el lugar y la escala.",
      ],
    ],
    cta: {
      titulo: "¿Vas a armar una sala de streaming?",
      texto:
        "Contanos el espacio, cuántas personas salen en cámara y para cuándo lo necesitás.",
      boton: "Consultar por una sala de streaming",
      item: {
        id: "streaming",
        nombre: "Proyecto sala de streaming",
        detalle: "Consulta para productora",
      },
    },
  },

  homeStudio: {
    path: "/home-studio",
    nombre: "Home studio",
    espacio: "Home studio",
    seo: {
      title: "Paneles acústicos para home studio",
      description:
        "Kits y paneles acústicos para home studio: voces sin eco y una mezcla en la que podés confiar. Te decimos cuántos van y dónde. Envíos a todo el país.",
    },
    eyebrow: "Home studio",
    titulo: "Paneles acústicos para tu home studio.",
    bajada:
      "Grabá voces sin el sonido de la habitación y mezclá sabiendo lo que escuchás. Te decimos cuántos paneles van y dónde, y te los enviamos a todo el país.",
    foto: {
      src: homeStudio,
      alt: "Home studio con tres paneles acústicos grafito detrás de los monitores",
    },
    problemas: [
      {
        titulo: "La voz suena a habitación",
        texto:
          "El micrófono capta los rebotes de paredes y techo. Unos pocos paneles detrás y a los costados del micrófono hacen la mayor diferencia.",
      },
      {
        titulo: "La mezcla no se traduce",
        texto:
          "Lo que en tu cuarto suena bien, en el auto o en el celular suena distinto. Tratar las primeras reflexiones y las esquinas te devuelve una escucha confiable.",
      },
      {
        titulo: "Graves que retumban o desaparecen",
        texto:
          "En una habitación chica los graves se acumulan en las esquinas. Ahí van las trampas de graves.",
      },
      {
        titulo: "No sabés cuántos paneles comprar",
        texto:
          "Contanos las medidas de la habitación y qué hacés en ella, y te recomendamos qué conviene y dónde va cada pieza.",
      },
    ],
    productos: {
      titulo: "Un kit para empezar, piezas para ajustar.",
      lead: "Elegí medida y color, y sumalo a tu consulta. Te respondemos por WhatsApp con el presupuesto y el envío.",
      ids: [
        "kit-home-studio",
        "panel-absorbente",
        "trampa-graves",
        "nube-techo",
        "difusor",
        "panel-slim",
      ],
    },
    pasos: {
      titulo: "Simple, desde tu casa.",
      lista: [
        [
          "Contanos tu habitación",
          "Medidas, una foto y qué hacés: grabar voces, producir, mezclar o tocar.",
        ],
        [
          "Te recomendamos el tratamiento",
          "Qué piezas, cuántas y dónde va cada una: un kit o una combinación a medida.",
        ],
        [
          "Fabricamos y enviamos",
          "En la medida y el color que elijas, a todo el país.",
        ],
        [
          "Si querés ir más allá",
          "Sumá la medición acústica: medimos antes y después y ajustamos.",
        ],
      ],
    },
    preguntas: [
      [
        "¿Cuántos paneles necesito?",
        "Depende de las medidas de la habitación y de lo que hagas en ella. Para una habitación chica, el Kit Home Studio es un buen punto de partida: cubre las primeras reflexiones y las esquinas. Mandanos las medidas y una foto y te decimos si te alcanza o qué sumarías.",
      ],
      [
        "¿Dónde van los paneles?",
        "Primero, en los puntos de primera reflexión: las paredes laterales entre vos y los monitores, a la altura de los oídos, y el techo sobre el escritorio. Después, la pared detrás de los monitores y las esquinas, con trampas de graves. Si grabás voces, sumá paneles detrás tuyo y a los costados.",
      ],
      [
        "¿La espuma no hace lo mismo?",
        "No. La espuma fina absorbe agudos, pero casi no controla medios ni graves: la sala queda opaca y los graves siguen retumbando. Nuestros paneles son de lana de roca de alta densidad con marco de madera, y trabajan en un rango de frecuencias más amplio.",
      ],
      ["¿Los paneles evitan que me escuche el vecino?", NO_AISLAN],
      [
        "¿Me pueden asesorar sin venir a mi casa?",
        "Sí. Con las medidas, una foto de la habitación y lo que hacés en ella, te recomendamos qué piezas van y dónde. Si querés más precisión, sumá la medición acústica presencial.",
      ],
      [
        "¿Envían a todo el país?",
        "Sí. Los fabricamos en Santa Fe y te cotizamos el envío a tu ciudad junto con los paneles.",
      ],
    ],
    cta: {
      titulo: "¿Armamos tu home studio?",
      texto:
        "Mandanos las medidas de la habitación y qué hacés en ella. Te respondemos por WhatsApp con lo que conviene.",
      boton: "Consultar por mi home studio",
      item: {
        id: "home-studio",
        nombre: "Tratamiento para home studio",
        detalle: "Consulta para home studio",
      },
    },
  },

  // Sin el bloque del RT60: su ejemplo (1,4 → 0,4 s) es de una sala chica y
  // un templo apunta a otro valor. Falta una foto de un templo real.
  iglesias: {
    path: "/iglesias",
    nombre: "Iglesias",
    espacio: "Iglesia o templo",
    seo: {
      title: "Acústica para iglesias y templos",
      description:
        "Que la palabra se entienda en todo el templo y la alabanza no se vuelva ruido. Medición, paneles y nubes de fabricación propia, instalados sin cortar las reuniones.",
    },
    eyebrow: "Iglesias y templos",
    titulo: "Que la palabra se entienda en todo el templo.",
    bajada:
      "Un mensaje claro desde la primera fila hasta la última, y una alabanza que suena a música y no a eco. Medimos el templo y proponemos un tratamiento que respeta el lugar.",
    foto: {
      src: medicion,
      alt: "Medición acústica con micrófono de medición y análisis en notebook",
    },
    problemas: [
      {
        titulo: "La prédica no se entiende en el fondo",
        texto:
          "En un salón grande el sonido rebota y las palabras se pisan. Subir el volumen no lo arregla, lo empeora. Bajar la reverberación, sí.",
      },
      {
        titulo: "La alabanza se vuelve una masa de sonido",
        texto:
          "Con banda, batería y voces, el eco junta todo y no se distingue nada. Tratamos las superficies que más rebotan para que cada instrumento y cada voz se escuchen.",
      },
      {
        titulo: "Paredes, techo y piso duros",
        texto:
          "Hormigón, vidrio y cerámica reflejan casi todo el sonido. Con paneles en las paredes y nubes o baffles en el techo, el templo deja de retumbar.",
      },
      {
        titulo: "Que acompañe la estética del lugar",
        texto:
          "Elegimos colores, formas y ubicación para que el tratamiento se integre al templo, sin tapar lo que tiene que verse.",
      },
    ],
    productos: {
      titulo: "Lo que usamos en un templo.",
      lead: "Fabricación propia, en la medida y el color del lugar. Sumalos a tu consulta y te pasamos el presupuesto.",
      ids: ["panel-absorbente", "nube-techo", "baffle-colgante", "difusor"],
    },
    pasos: {
      titulo: "Sin cortar las reuniones.",
      lista: [
        [
          "Medimos el templo",
          "La reverberación en distintos puntos del salón, desde el frente hasta el fondo.",
        ],
        [
          "Propuesta y render",
          "Cantidades, ubicación y un render 3D para que lo vea quien decide, antes de fabricar.",
        ],
        [
          "Fabricación e instalación",
          "Paneles a medida, instalados en días y horarios sin actividad. Si hace falta, por etapas.",
        ],
        [
          "Medición final",
          "Medimos de nuevo y te entregamos el antes y después.",
        ],
      ],
    },
    preguntas: [
      [
        "¿Por qué no se entiende la palabra si el sonido está fuerte?",
        "Porque el problema no es el volumen, es el eco. En un salón grande, cada sílaba sigue sonando cuando llega la siguiente y se pisan. Subir el volumen suma más rebote; bajar la reverberación es lo que hace que se entienda.",
      ],
      [
        "¿Con un buen equipo de sonido no alcanza?",
        "Ayuda, pero no resuelve la sala. El mejor equipo en un templo con mucha reverberación sigue sonando confuso. Primero se trata el espacio y después se ajusta el sonido.",
      ],
      [
        "¿El templo va a quedar sin vida para la música?",
        "No. El objetivo no es apagar el sonido sino controlarlo: que la palabra se entienda y que la banda y el canto de la congregación conserven cuerpo. Por eso medimos y fijamos un objetivo antes de proponer.",
      ],
      [
        "¿Se puede hacer por etapas?",
        "Sí. Empezamos por las superficies que más mejoran el sonido y dejamos planificado el resto, para avanzar a medida que la comunidad lo permita.",
      ],
      [
        "¿Hay que cerrar el templo para instalar?",
        "No. Coordinamos la instalación en días y horarios sin reuniones.",
      ],
      ["¿Los paneles evitan que el sonido moleste a los vecinos?", NO_AISLAN],
      [
        "¿Trabajan con iglesias fuera de Santa Fe?",
        "Sí. La medición y la instalación son presenciales y se coordinan según la ciudad y el tamaño del templo. Los paneles se envían a todo el país.",
      ],
    ],
    cta: {
      titulo: "¿Querés que se escuche mejor en tu iglesia?",
      texto:
        "Contanos el tamaño del templo, cuántas personas se reúnen y si hay banda. Te respondemos por WhatsApp con los próximos pasos.",
      boton: "Consultar por mi iglesia",
      item: {
        id: "iglesia",
        nombre: "Proyecto acústico para iglesia",
        detalle: "Consulta para iglesia o templo",
      },
    },
  },
} satisfies Record<string, Rubro>;

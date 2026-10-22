"use client";

import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { useEffect } from "react";

// Visitas (Vercel Web Analytics) y conversiones: cada clic en un enlace a
// WhatsApp se registra como "WhatsApp" con la página de origen. Un solo
// listener en el documento cubre todos los botones y enlaces del sitio.
// Los eventos propios requieren el plan Pro de Vercel; en Hobby se ignoran.
export function Analitica() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as Element).closest?.('a[href^="https://wa.me/"]');
      if (link) track("WhatsApp", { pagina: location.pathname });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return <Analytics />;
}

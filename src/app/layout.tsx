import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/content/site";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Toast } from "@/components/cart/Toast";
import { Analitica } from "@/components/layout/Analitica";
import { FloatingActions, Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import "./globals.css";

// Todo el sitio es estático: el build falla si algo requiere render por request.
export const ensureStatic = "navigation";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Las páginas internas dan solo su título: "Empresas | Acústica Santa Fe".
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "Acondicionamiento acústico",
  keywords: [
    "paneles acústicos",
    "paneles acústicos a medida",
    "acondicionamiento acústico",
    "tratamiento acústico",
    "trampas de graves",
    "difusor acústico",
    "nube acústica",
    "sala de streaming",
    "home studio",
    "Santa Fe",
    "Argentina",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  viewportFit: "cover", // habilita env(safe-area-inset-*) en iPhone
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141516" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={manrope.variable}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Saltar al contenido
        </a>
        <Nav />
        <main id="contenido">{children}</main>
        <Footer />
        <FloatingActions />
        <CartDrawer />
        <Toast />
        <Analitica />
      </body>
    </html>
  );
}

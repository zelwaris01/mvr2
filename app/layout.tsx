import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/app/_components/Header";
import { BottomNav } from "@/app/_components/BottomNav";
import { CartProvider } from "@/app/_lib/cart";
import { LocaleProvider } from "@/app/_lib/i18n";
import { CartDrawer } from "@/app/_components/CartDrawer";

const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  /* The same lockup the header and the footer carry: the name, signed by the
     studio. A template so a child segment only has to name itself — the site
     name is appended for it, and no page re-types the suffix. */
  title: {
    default: "MVR Shop — by MVR World",
    template: "%s — MVR Shop",
  },
  description:
    "Le répertoire des boutiques du mall, et les visites virtuelles signées MVR World.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0a09",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${archivo.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        {/* The basket wraps everything: the header counts it, the boutique
            pages fill it, and the drawer is mounted once here rather than
            once per page. */}
        <LocaleProvider>
          <CartProvider>
            <Header />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <BottomNav />
            <CartDrawer />
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

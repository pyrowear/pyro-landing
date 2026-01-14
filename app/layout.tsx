import "./globals.css";
import Pixel from "@/components/Pixel";

export const metadata = {
  icons: { icon: '/favicon.png' },
  title: "PYRO WEAR — Doudoune Essential",
  description: "Livraison 24–48h au Maroc • Paiement à la livraison (COD).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Pixel />
        {children}
      </body>
    </html>
  );
}

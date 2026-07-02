import "./globals.css";
import { Itim, Montserrat, Nunito } from "next/font/google";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const itim = Itim({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-itim",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata = {
  title: "Site d'annonces BALLOUCHI",
  description:
    "Trouver les meilleures annonces en Tunisie. Vendez, achetez et publier votre annonce près de chez vous.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${itim.variable} ${montserrat.variable} ${nunito.variable}`}>
      <body className="flex flex-col min-h-screen">
        <Header />
        <NavBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Rudasingwa Cyusa Gael | Full-Stack Developer",
  description: "Portfolio of Rudasingwa Cyusa Gael, a junior full-stack developer and UI/UX designer in Kigali, Rwanda.",
  openGraph: { title: "Rudasingwa Cyusa Gael", description: "Full-Stack Developer | UI/UX Designer", images: ["/images/portrait.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(() => { try { const saved = localStorage.getItem("theme"); const theme = saved === "dark" || saved === "light" ? saved : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); document.documentElement.classList.toggle("dark", theme === "dark"); document.documentElement.style.colorScheme = theme; } catch {} })()`;
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body className={montserrat.variable}><ThemeProvider>{children}</ThemeProvider></body></html>;
}

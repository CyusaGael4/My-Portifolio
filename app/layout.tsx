import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "./components/ThemeProvider";
import RevealObserver from "./components/RevealObserver";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/Montserrat-Variable.ttf",
  variable: "--font-montserrat",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cyusagael.vercel.app"),
  verification: { google: "qV66My2p2Pct9b00L7NjQHapy24xSa3nLvIu7xjApM8" },
  title: "Rudasingwa Cyusa Gael | Full-Stack Software Engineer",
  description: "Portfolio of Rudasingwa Cyusa Gael, a junior Full-Stack Software Engineer and UI/UX designer in Kigali, Rwanda.",
  icons: { icon: "/R Favicon.png", shortcut: "/R Favicon.png", apple: "/R Favicon.png" },
  openGraph: {
    title: "Rudasingwa Cyusa Gael",
    description: "Full-Stack Software Engineer | UI/UX Designer",
    images: [{ url: "/R Favicon.png", width: 32, height: 32, alt: "Rudasingwa Cyusa Gael favicon" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const themeScript = `(() => { try { const saved = sessionStorage.getItem("theme"); const theme = saved === "dark" || saved === "light" ? saved : "light"; document.documentElement.classList.toggle("dark", theme === "dark"); document.documentElement.style.colorScheme = theme; } catch {} })()`;
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body className={montserrat.variable}><ThemeProvider><RevealObserver />{children}</ThemeProvider></body></html>;
}

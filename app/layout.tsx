import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Rudasingwa Cyusa Gael — Full-Stack Developer",
  description: "Portfolio of Rudasingwa Cyusa Gael, a junior full-stack developer and UI/UX designer in Kigali, Rwanda.",
  openGraph: { title: "Rudasingwa Cyusa Gael", description: "Full-Stack Developer | UI/UX Designer", images: ["/images/portrait.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={jakarta.variable}>{children}</body></html>;
}

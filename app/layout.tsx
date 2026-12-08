import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Quien Juega Hoy",
  description: "Agenda de fútbol: partidos de hoy y de mañana",
};

// Footer data
const footer = {
  text: "Quien Juega Hoy?. Todos los derechos reservados.",
  year: new Date().getFullYear(),
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="mt-auto flex items-center justify-center bg-zinc-300 py-2 dark:bg-black">
          <p className="text-sm text-zinc-800 dark:text-zinc-400">
            &copy; {footer.year} {footer.text}
          </p>
        </footer>
      </body>
    </html>
  );
}

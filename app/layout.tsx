import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/navBar";
import HomeButton from "@/components/homeButton";
import Image from "next/image";
import Link from "next/link";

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
        <div className="mx-auto flex w-full flex-1 flex-col md:max-w-3xl lg:max-w-4xl">
          <div className="flex items-center justify-between px-3 py-5">
            <Link href="/">
              <Image src="/t90.png" alt="Football total90 image" width={150} height={150} className="h-[60px] w-[60px] sm:h-[70px] sm:w-[70px]" />
            </Link>
            <NavBar />
          </div>
          <div className="flex flex-1 flex-col p-4">{children}</div>
        </div>
        <HomeButton />
        <footer className="mt-auto flex items-center justify-center bg-zinc-300 py-2 dark:bg-black">
          <p className="text-sm text-zinc-800 dark:text-zinc-400 text-center">
            &copy; {footer.year} {footer.text}
          </p>
        </footer>
      </body>
    </html>
  );
}

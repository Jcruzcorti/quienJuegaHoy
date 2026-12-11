import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { NavBar } from "@/components/navBar";
import HomeButton from "@/components/homeButton";
import Image from "next/image";
import Link from "next/link";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const oswald = Oswald({ subsets: ['latin'], variable: '--font-heading' });

export const viewport: Viewport = {
  // Bottom stop of the page gradient; iOS Safari chrome cannot paint a gradient.
  themeColor: "hsl(202.98, 19.18%, 51.96%)",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://quienjuegahoy.vercel.app"),
  title: {
    default: "Quien Juega Hoy",
    template: "%s · Quien Juega Hoy",
  },
  description: "Agenda de fútbol: partidos de hoy y de mañana",
  openGraph: {
    siteName: "Quien Juega Hoy",
    locale: "es_AR",
    type: "website",
  },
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
      className={cn("h-full", "antialiased", "font-sans", inter.variable, oswald.variable)}
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
        <div className="sticky top-0 z-20 flex items-center justify-between sm:justify-around bg-background/55 px-3 py-6 pt-2 backdrop-blur-sm mask-b-from-85%">
          <Link href="/">
            <Image src="/t90.png" alt="Football total90 image" width={150} height={150} className="h-[60px] w-[60px] sm:h-[70px] sm:w-[70px] shadow-xl backdrop-blur-sm rounded-full" />
          </Link>
          <NavBar />
        </div>
        <div className="mx-auto flex w-full flex-1 flex-col md:max-w-3xl lg:max-w-4xl">

          <div className="flex flex-1 flex-col p-2 pb-10">{children}</div>
        </div>
        <HomeButton />
        <footer className="mt-auto flex items-center justify-center bg-zinc-300 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] dark:bg-black">
          <p className="text-sm sm:text-sm text-zinc-800 dark:text-zinc-400 text-center">
            &copy; {footer.year} {footer.text}
          </p>
        </footer>
      </body>
    </html>
  );
}

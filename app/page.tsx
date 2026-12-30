import Image from "next/image";
import Link from "next/link";
import { LeaguesInfo } from "@/components/leaguesInfo";
import { AVAILABLE_LEAGUES } from "@/lib/football/matches";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <main className="flex flex-col  items-center gap-8 ">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Image
            src="/t90.png"
            alt="Football total90 image"
            width={150}
            height={150}
            className="h-[120px] w-[120px] sm:h-[150px] sm:w-[150px] shadow-xl backdrop-blur-sm rounded-full"
          />
          <h1 className="sm:text-4xl text-2xl font-bold">Quien Juega Hoy?</h1>

        </div>
        <div className="flex flex-col items-center gap-2 sm:gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <h2 className="sm:text-2xl text-lg font-bold text-center">Bienvenido a la agenda deportiva del futbolero
            </h2>
            <LeaguesInfo leagues={AVAILABLE_LEAGUES} />
          </div>
          <p className="sm:text-lg text-base text-center ">
            Mira quién juega{" "}
            <Link href="/hoy" className="font-bold underline underline-offset-4">
              hoy
            </Link>{" "}
            o{" "}
            <Link href="/manana" className="font-bold underline underline-offset-3">
              mañana
            </Link>.
          </p>
        </div>
      </main>
    </div>
  );
}

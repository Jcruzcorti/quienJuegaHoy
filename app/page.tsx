import Image from "next/image";
import { LeaguesInfo } from "@/components/leaguesInfo";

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
            className="h-[120px] w-[120px] sm:h-[150px] sm:w-[150px]"
          />
          <h1 className="sm:text-4xl text-2xl font-bold">Quien Juega Hoy?</h1>

        </div>
        <div className="flex flex-col items-center gap-3 sm:gap-5">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-4">
            <h2 className="sm:text-2xl text-lg font-bold text-center">Bienvenido a la agenda deportiva del futbolero
            </h2>
            <LeaguesInfo />
          </div>
          <p className="sm:text-lg text-base text-center ">
            Aquí podrás encontrar la información de los partidos de fútbol del dia de la fecha o del siguiente.
            <br />
            Haz click en los botones de Hoy o Manana para verlos en detalle.
          </p>
        </div>
      </main>
    </div>
  );
}

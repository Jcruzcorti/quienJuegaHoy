import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <main className="flex flex-col sm:flex-row items-center gap-4">
        <Image
          src="/t90.png"
          alt="Football total90 image"
          width={200}
          height={200}
          className="h-[120px] w-[120px] sm:h-[200px] sm:w-[200px]"
        />
        <h1 className="sm:text-4xl text-2xl font-bold">Quien Juega Hoy?</h1>
      </main>
    </div>
  );
}

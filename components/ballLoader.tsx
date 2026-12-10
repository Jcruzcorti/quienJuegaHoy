import Image from "next/image"

export function BallLoader() {
  return (
    <div role="status" className="flex flex-col gap-4 flex-1 items-center justify-center py-5">
      <Image
        src="/tango.png"
        alt=""
        width={96}
        height={96}
        loading="eager"
        className="size-20 animate-[spin_3s_linear_infinite] motion-reduce:animate-none sm:size-28"
      />
      <span className="text-center text-foreground font-bold text-base sm:text-xl">Cargando partidos...</span>
    </div>
  )
}

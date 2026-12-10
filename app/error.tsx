"use client" // Error boundaries must be Client Components

import { useEffect } from "react"
// import { Button } from "@/components/ui/button"

// function getErrorMessage(error: unknown) {
//   // Do not use `instanceof Error`: this file's default export is also named Error.
//   if (typeof error === "object" && error !== null && "message" in error && typeof error.message === "string") {
//     return error.message
//   }
//   return String(error)
// }

export default function AppError({ error }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-1 items-center justify-center">
      <main className="flex flex-col items-center gap-4 px-4 text-center">
        <h1 className="text-2xl font-bold sm:text-4xl">Ups, algo no salió bien </h1>
        {/* <p className="text-base sm:text-lg">{getErrorMessage(error)}</p> */}
        <p className="text-base sm:text-lg">El árbitro cobró penal sin dudarlo. Prueba reintentar mas tarde por favor.</p>
        {/* <Button variant="outline" onClick={() => retry()} className="bg-background/55 shadow-md backdrop-blur-sm">
          Reintentar
        </Button> */}
      </main>
    </div>
  )
}

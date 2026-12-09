"use client"

import { CircleHelp } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function LeaguesInfo() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Ligas disponibles"
            className="rounded-full border bg-background/55 shadow-md backdrop-blur-sm"
          />
        }
      >
        <CircleHelp className="size-7" />
      </DialogTrigger>
      <DialogContent className="bg-background">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">Ligas disponibles</DialogTitle>
          <DialogDescription>
            Los partidos corresponden a las primeras divisiones de Inglaterra,
            Italia, España, Alemania, Francia y Portugal. También se muestran
            Champions League, Mundial y Eurocopa.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          {/* haz que este button est en la parte derecha por favor */}
          <DialogClose render={<Button variant="outline" className="w-24 ml-auto" />}>
            Entiendo
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

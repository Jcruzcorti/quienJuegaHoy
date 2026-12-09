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
import { LEAGUES } from "@/lib/football/leagues"

export function LeaguesInfo() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label="Ligas disponibles"
            className="rounded-full border bg-background/55 shadow-md backdrop-blur-sm cursor-pointer"
          />
        }
      >
        <CircleHelp className="size-7" />
      </DialogTrigger>
      <DialogContent className="bg-background">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">Ligas disponibles</DialogTitle>
          <DialogDescription>
            Estas son las competiciones que vas a encontrar en la agenda:
          </DialogDescription>
        </DialogHeader>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          {LEAGUES.map((league) => (
            <li key={league.id}>{league.name}</li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          Los horarios se muestran automáticamente en la hora de tu zona, según
          la configuración de tu dispositivo.
        </p>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" className="w-24 ml-auto cursor-pointer" />}>
            Entiendo
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

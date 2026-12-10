import { House } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomeButton() {
    return (
        <Button
            nativeButton={false}
            render={<Link href="/" aria-label="Home page" />}
            variant="outline"
            size="icon-lg"
            className="fixed right-4 bottom-16 z-10 border bg-background/80 text-foreground shadow-md backdrop-blur-sm hover:bg-muted/70"
        >
            <House strokeWidth={2} className="size-5 sm:size-7" />
        </Button>
    )
}

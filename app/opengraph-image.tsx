import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Quien Juega Hoy: agenda de fútbol de hoy y mañana"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/t90.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          background: "linear-gradient(to top, hsl(203, 19%, 52%), hsl(210, 100%, 98%))",
          color: "#0a0a0a",
        }}
      >
        <img src={logoSrc} width={260} height={260} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 80, fontWeight: 700 }}>Quien Juega Hoy?</div>
          <div style={{ fontSize: 40 }}>Partidos de hoy y mañana, en tu horario</div>
        </div>
      </div>
    ),
    { ...size },
  )
}

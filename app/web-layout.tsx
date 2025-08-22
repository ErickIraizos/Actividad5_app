import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import "./globals.css"

export const metadata: Metadata = {
  title: "Clima por Ciudad - Web",
  description: "Consulta el clima actual de cualquier ciudad del mundo - Versión Web",
}

export default function WebLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={GeistSans.className}>
        {children}
      </body>
    </html>
  )
}

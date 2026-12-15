import type { Metadata } from 'next'
import { Source_Serif_4, Ultra } from 'next/font/google'
import './globals.css'

const headerfont = Ultra({ subsets: ['latin'], weight: '400' })
const bodyfont = Source_Serif_4({ subsets: ['latin'], weight: '200' })

export const metadata: Metadata = {
  title: 'Jesper Strange Klitgaard',
  description: 'Freelance frontend developer with a passion for UI/UX',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const style = {
    '--bodyfont': bodyfont.style.fontFamily,
    '--headerfont': headerfont.style.fontFamily,
  } as React.CSSProperties

  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://stats.strangeklitgaard.dk/script.js"
          data-website-id="0939d4bd-7867-4183-80ec-8d0ef72274f2"
        ></script>
      </head>
      <body style={style}>{children}</body>
    </html>
  )
}

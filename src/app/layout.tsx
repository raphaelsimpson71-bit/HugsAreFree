import type { Metadata } from 'next'
import { Permanent_Marker, Archivo } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const permanentMarker = Permanent_Marker({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-permanent-marker',
})

const archivo = Archivo({
  weight: ['400', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-archivo',
})

export const metadata: Metadata = {
  title: 'Hugs Are Free | A Movement of Kindness',
  description:
    'Hugs Are Free is a movement dedicated to spreading kindness, raising mental health awareness, and building stronger, more caring communities.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${permanentMarker.variable} ${archivo.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

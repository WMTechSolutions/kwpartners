import { Raleway, Inter } from 'next/font/google'
import './globals.css'

const raleway = Raleway({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['500', '600', '700', '800'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
})

export const metadata = {
  title: 'Keller Williams Realty Partners | Woodstock & Canton, GA',
  description:
    'Keller Williams Realty Partners — Woodstock & Canton, GA. Where Entrepreneurs Thrive.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} ${inter.variable}`}>{children}</body>
    </html>
  )
}

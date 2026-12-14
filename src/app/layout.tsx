import { Caveat, Cinzel_Decorative, EB_Garamond } from "next/font/google"
import "./globals.css"

/* Display / "Harry" style headings (spine + page headings). */
const display = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-harry-src",
})

/* Book body serif. */
const serif = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif-src",
})

/* Handwritten script used for page body text. */
const script = Caveat({
  subsets: ["latin"],
  variable: "--font-script-src",
})

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${serif.variable} ${script.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}

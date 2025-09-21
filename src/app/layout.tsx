import './globals.css'
export const metadata = {
  title: 'Shining Next.js Project',
  description: 'Home About Contact pages with shining UI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <main className="p-6">{children}</main>
      </body>
    </html>
  )
}

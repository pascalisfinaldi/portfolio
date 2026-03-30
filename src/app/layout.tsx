import './globals.css'

export const metadata = {
  title: 'Pascalis Bangkit Finaldi',
  description: 'Profile Of Pascalis Bangkit Finaldi',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

import { Providers } from './providers'
import './globals.css'

export const metadata = {
  title: 'API Fetcher',
  description: 'Fetch and display API data with custom headers',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
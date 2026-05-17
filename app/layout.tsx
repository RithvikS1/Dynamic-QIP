import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DynamicQIP - Dynamic Quality Incentive Program Model',
  description: 'A mathematical framework for equitable healthcare payout distribution that rewards both high performance and measurable improvement across clinics of all sizes.',
  keywords: ['QIP', 'Quality Improvement Program', 'Healthcare', 'Incentive Design', 'Mathematical Modeling', 'Payout Calculator'],
  authors: [{ name: 'DynamicQIP Team' }],
  openGraph: {
    title: 'DynamicQIP - Dynamic Quality Incentive Program Model',
    description: 'A mathematical framework for equitable healthcare payout distribution.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#3B82F6',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans text-text bg-background min-h-screen">
        <header className="border-b border-secondary bg-white print:hidden sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="text-lg font-semibold text-text hover:text-primary transition-colors">
              DynamicQIP
            </a>
            <nav className="flex items-center gap-6 text-sm">
              <a href="/calculator" className="text-gray-600 hover:text-primary transition-colors">Calculator</a>
              <a href="/formula" className="text-gray-600 hover:text-primary transition-colors">Formula</a>
              <a href="/about" className="text-gray-600 hover:text-primary transition-colors">About</a>
              <a 
                href="https://github.com/RithvikS1/Dynamic-QIP" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary transition-colors"
              >
                GitHub
              </a>
            </nav>
          </div>
        </header>
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}

import './globals.css'

export const metadata = {
  title: 'ClawDBot | AI-Powered Blockchain Consulting',
  description: 'Enterprise smart contract development, security audits, and blockchain consulting services',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}

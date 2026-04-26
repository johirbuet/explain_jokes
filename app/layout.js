export const metadata = {
  title: 'Explain Jokes',
  description: 'Get explanations for jokes using GPT-4',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
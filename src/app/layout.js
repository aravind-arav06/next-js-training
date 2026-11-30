import './globals.css'

const RootLayout = ({ children }) => {
  return (
    <html>
      <body className="min-h-screen p-0 m-0 flex flex-col bg-blue-500">{children}</body>
    </html>
  )
}

export default RootLayout
import React from 'react'

const RootLayout = ({ children }) => {
  return (
    <html>
      <body className="min-h-screen p-0 m-0 flex flex-col">{children}</body>
    </html>
  )
}

export default RootLayout
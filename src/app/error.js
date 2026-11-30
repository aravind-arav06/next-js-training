'use client'

import Alert from "./components/Alert"

const ErrorPage = () => {
  return (
    <div className="min-h-screen text-2xl font-bold flex items-center justify-center">
        <Alert title="502 | Generic Error Page"  description="Some error happened" />
    </div>
  )
}

export default ErrorPage
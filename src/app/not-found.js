import Alert from './components/Alert'
const NotFoundPage = () => {
  return (
    <div className="min-h-screen text-2xl font-bold flex items-center justify-center">
        <Alert variant="warning" title="404 | Not Found" description="The page you requested is not found" />
    </div>
  )
}

export default NotFoundPage
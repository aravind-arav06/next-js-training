import Alert from "./components/Alert"
const ForbiddenPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Alert title="401 | Access Restricted" description="You don&apos;t have permission to access this page. Please contact an admin for more info." />
    </div>
  )
}

export default ForbiddenPage
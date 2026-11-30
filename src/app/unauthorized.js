import Alert from "./components/Alert";

const UnAuthorizedPage = () => {
  return (
<div className="min-h-screen flex items-center justify-center p-4">
    <Alert variant="warning" title="403 | Unauthorized" description="You have no access to this page. Please redirect to Home page." />
</div>
  )
}

export default UnAuthorizedPage
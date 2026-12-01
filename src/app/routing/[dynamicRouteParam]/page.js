const DynamicRoutePage = async ({ params }) => {
    const { dynamicRouteParam } = await params
  return (
    <div>The dynamic route param from the URL is {dynamicRouteParam}</div>
  )
}

export default DynamicRoutePage
import { error, forbidden, unauthorized, notFound } from 'next/navigation'
export default async function Home() {

  if(true) {
    notFound()
  }

  return (
    <div className='bg-gray-50 text-xl font-bold p-4'>
      Topics Covered so far: 
      <ul className="mt-4 ml-4 pl-4 font-normal text-base list-disc">
        <li>Pages and the reserved keyword for the page and layout</li>
      </ul>
    </div>
  )
  
}

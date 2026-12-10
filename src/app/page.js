import { error, forbidden, unauthorized, notFound } from "next/navigation";
export default async function Home() {
  return (
    <div className="bg-gray-50 text-xl font-bold p-4">
      Topics Covered so far:
      <ul className="mt-4 ml-4 pl-4 font-normal text-base list-disc">
        <li>Pages and the reserved keyword for the page and layout</li>
        <li>
          File based routing and dynamic routing (using params to extract URL
          param)
        </li>
        <li>Parallel Routes, Intercepting Routes and Grouping routes</li>
        <li>Adding Route handlers</li>
      </ul>
    </div>
  );
}

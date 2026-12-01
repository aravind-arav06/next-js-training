import { addProduct } from "./action";
import  Link  from "next/link";


const fetchProducts = async () => {
  return await (
    await fetch("https://dummyjson.com/products", { cache: "force-cache" })
  ).json();
};

const ProductListPage = async () => {
  
  const { products } = await fetchProducts();

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
        {products.map((product) => (
          <div
            key={product.id}
            className="border border-gray-200 rounded-lg overflow-hidden shadow-sm bg-white flex flex-col"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover bg-gray-100"
            />
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                  {product.category}
                </span>
                <h2 className="text-lg font-semibold text-gray-800 mt-1 line-clamp-1">
                  {product.title}
                </h2>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                  {product.description}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">
                  ${product.price}
                </span>
                
                  <Link className='rounded-md bg-zinc-950 hover:bg-zinc-600 text-white font-medium py-2 px-4' href={`/products/${product.id}`}>View Details</Link>
                
                <span className="text-sm text-yellow-600 font-medium">
                  ★ {product.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="max-w-xl mx-auto border border-gray-200 rounded-xl p-6 bg-gray-50 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Add a New Product
        </h2>

        <form action={addProduct} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Product Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              placeholder="e.g., Wireless Mechanical Keyboard"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Price ($)
              </label>
              <input
                type="number"
                id="price"
                name="price"
                step="0.01"
                required
                placeholder="99.99"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Category
              </label>
              <input
                type="text"
                id="category"
                name="category"
                required
                placeholder="e.g., electronics"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              required
              placeholder="Enter product details..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-medium py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Add Product
          </button>
        </form>
      </section>
    </main>
  );
};

export default ProductListPage;

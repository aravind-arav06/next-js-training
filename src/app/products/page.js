import { fetchCategoryProducts, fetchProducts } from "./action";
import Link from "next/link";

const ProductListPage = async ({ searchParams }) => {
  const resolvedParams = await searchParams;
  const category = resolvedParams?.category;

  const { products } = category
    ? await fetchCategoryProducts(category)
    : await fetchProducts();

  return <ProductList products={products} />;
};

const ProductList = ({ products = [] }) => {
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

                <Link
                  className="rounded-md bg-zinc-950 hover:bg-zinc-600 text-white font-medium py-2 px-4"
                  href={`/products/${product.id}`}
                >
                  View Details
                </Link>

                <span className="text-sm text-yellow-600 font-medium">
                  ★ {product.rating}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default ProductListPage;

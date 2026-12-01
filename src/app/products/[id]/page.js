import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 3600 }, 
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.title} | My Store`,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.images.length > 1 ? product.images : [product.thumbnail],
    },
  };
}


export default async function ProductDetailsPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <Link 
        href="/products" 
        className="inline-block mb-6 text-sm font-medium text-blue-600 hover:underline"
      >
        &larr; Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        {/* Product Image */}
        <div className="flex flex-col items-center justify-center bg-gray-50 rounded-lg p-4">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full max-h-96 object-contain"
          />
          {/* Thumbnail Gallery (if multiple images exist) */}
          {product.images?.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.title} view ${index + 1}`}
                  className="w-16 h-16 object-cover rounded border border-gray-200"
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">
              {product.category}
            </span>

            <h1 className="text-3xl font-bold text-gray-900 mt-3">
              {product.title}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Brand: <span className="font-medium text-gray-700">{product.brand || 'Generic'}</span> • 
              Rating: <span className="font-medium text-yellow-600">★ {product.rating}</span>
            </p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">
                ${product.price}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                  {product.discountPercentage}% OFF
                </span>
              )}
            </div>

            <p className="text-gray-600 mt-6 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-600">
              <p>
                <span className="font-semibold text-gray-800">Availability:</span>{' '}
                <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
                  {product.availabilityStatus || `${product.stock} in stock`}
                </span>
              </p>
              {product.shippingInformation && (
                <p>
                  <span className="font-semibold text-gray-800">Shipping:</span> {product.shippingInformation}
                </p>
              )}
              {product.warrantyInformation && (
                <p>
                  <span className="font-semibold text-gray-800">Warranty:</span> {product.warrantyInformation}
                </p>
              )}
            </div>
          </div>

          <button className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition">
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
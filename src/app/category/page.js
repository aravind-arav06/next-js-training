import Link from "next/link";

const CategoryListPage = async () => {
  const fetchCategory = async () => {
    const result = await (
      await fetch("https://dummyjson.com/products/categories")
    ).json();
    return result;
  };

  const categories = await fetchCategory();

  return (
    <main className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Categories
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Select a category to browse matching products.
          </p>
        </div>

        <ul className="divide-y divide-neutral-200/80 bg-white rounded-2xl border border-neutral-200/80 shadow-sm overflow-hidden">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/products?category=${category.slug}`}
                className="group flex items-center justify-between px-6 py-5 hover:bg-neutral-50/80 transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-sm font-semibold text-neutral-700 group-hover:bg-neutral-900 group-hover:text-white transition-colors duration-200">
                    {category.name.charAt(0)}
                  </span>

                  <div>
                    <h2 className="text-base font-medium text-neutral-900 group-hover:text-black">
                      {category.name}
                    </h2>
                    <p className="text-xs text-neutral-400 font-mono mt-0.5">
                      /{category.slug}
                    </p>
                  </div>
                </div>

                <span className="text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1 transition-all duration-200">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
};

export default CategoryListPage;

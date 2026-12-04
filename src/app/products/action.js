"use server";

import { revalidatePath } from "next/cache";

export async function addProduct(formData) {
  const title = formData.get("title");
  const price = Number(formData.get("price"));
  const category = formData.get("category");
  const description = formData.get("description");

  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      price,
      category,
      description,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to add product");
  }

  revalidatePath("/products");
}

export const fetchProducts = async () => {
  return await (
    await fetch("https://dummyjson.com/products", { cache: "force-cache" })
  ).json();
};

export const fetchCategoryProducts = async (category) => {
  return await (
    await fetch(`https://dummyjson.com/products/category/${category}`, {
      cache: "force-cache",
    })
  ).json();
};

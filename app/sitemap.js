export const dynamic = "force-static";

export default async function sitemap() {
  const baseUrl = "https://shopzy.netlify.app";
  const response = await fetch("https://dummyjson.com/products?limit=100", {
    next: { revalidate: 86400 },
  });
  const data = await response.json();

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/products`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/categories`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/search`, changeFrequency: "weekly", priority: 0.7 },
    ...data.products.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,
      changeFrequency: "weekly",
      priority: 0.6,
    })),
  ];
}

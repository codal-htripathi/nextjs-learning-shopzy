const API_BASE = "https://dummyjson.com";

async function apiFetch(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    next: { revalidate: 3600 },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Shopzy could not load data (${response.status})`);
  }

  return response.json();
}

export function getProducts({ limit = 12, skip = 0 } = {}) {
  return apiFetch(`/products?limit=${limit}&skip=${skip}`);
}

export function getProduct(id) {
  return apiFetch(`/products/${id}`);
}

export function getCategories() {
  return apiFetch("/products/categories");
}

export function getCategoryProducts(slug, { limit = 12, skip = 0 } = {}) {
  return apiFetch(
    `/products/category/${slug}?limit=${limit}&skip=${skip}`
  );
}

export function searchProducts(query) {
  return apiFetch(
    `/products/search?q=${encodeURIComponent(query)}&limit=100`
  );
}

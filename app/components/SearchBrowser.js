"use client";

import { useEffect, useState } from "react";

import ProductCard from "./ProductCard";

export default function SearchBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [productsResponse, categoriesResponse] = await Promise.all([
        fetch("https://dummyjson.com/products?limit=100"),
        fetch("https://dummyjson.com/products/categories"),
      ]);
      const [productsData, categoriesData] = await Promise.all([
        productsResponse.json(),
        categoriesResponse.json(),
      ]);
      setProducts(productsData.products);
      setCategories(categoriesData);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = products.filter((product) => {
    const matchesQuery =
      !query ||
      product.title.toLowerCase().includes(query.trim().toLowerCase()) ||
      product.description.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <>
      <div className="search-tools">
        <label>
          <span>Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try 'phone' or 'beauty'"
          />
        </label>
        <label>
          <span>Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option value={item.slug} key={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {loading ? (
        <div className="empty-state">Loading products...</div>
      ) : filtered.length ? (
        <>
          <p className="result-count">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </p>
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">No products match your search.</div>
      )}
    </>
  );
}

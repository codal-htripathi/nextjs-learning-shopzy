"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductBrowser({ initialProducts, initialTotal }) {
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  async function loadMore() {
    setLoading(true);
    const skip = page * 12;
    const response = await fetch(
      `https://dummyjson.com/products?limit=12&skip=${skip}`
    );
    const data = await response.json();
    setProducts((current) => [...current, ...data.products]);
    setPage((current) => current + 1);
    setLoading(false);
  }

  return (
    <>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
      {products.length < initialTotal && (
        <div className="load-more">
          <button
            className="button button-secondary"
            onClick={loadMore}
            disabled={loading}
            type="button"
          >
            {loading ? "Loading..." : "Load more"}
          </button>
        </div>
      )}
    </>
  );
}

import Link from "next/link";
import { getCategories, getProducts } from "./lib/api";
import ProductCard from "./components/ProductCard";

export default async function Home() {
  const [productsData, categories] = await Promise.all([
    getProducts({ limit: 8 }),
    getCategories(),
  ]);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Fresh picks for every day</span>
            <h1>Find your next favorite thing.</h1>
            <p>
              Explore quality finds across beauty, electronics, fashion, and
              more.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/products">
                Shop products
              </Link>
              <Link className="button button-secondary" href="/categories">
                Browse categories
              </Link>
            </div>
          </div>
          <div className="hero-card" aria-label="Shopzy offer">
            <span>Weekend deal</span>
            <strong>Up to 20% off</strong>
            <small>on selected essentials</small>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Explore</span>
            <h2>Popular categories</h2>
          </div>
          <Link className="text-link" href="/categories">
            View all
          </Link>
        </div>
        <div className="category-grid">
          {categories.slice(0, 8).map((category) => (
            <Link
              className="category-card"
              href={`/categories/${category.slug}`}
              key={category.slug}
            >
              <span>{category.name}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Trending now</span>
              <h2>Popular products</h2>
            </div>
            <Link className="text-link" href="/products">
              See all products
            </Link>
          </div>
          <div className="product-grid">
            {productsData.products.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

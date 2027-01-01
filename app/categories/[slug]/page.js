import Link from "next/link";
import { getCategories, getCategoryProducts } from "../../lib/api";
import ProductCard from "../../components/ProductCard";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const categoryName = slug.replaceAll("-", " ");
  return {
    title: `${categoryName} products`,
    description: `Shop ${categoryName} products on Shopzy.`,
  };
}

export const dynamicParams = false;

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const data = await getCategoryProducts(slug, { limit: 100 });

  return (
    <section className="section container">
      <Link className="back-link" href="/categories">← All categories</Link>
      <div className="page-heading">
        <span className="eyebrow">Category</span>
        <h1>{slug.replaceAll("-", " ")}</h1>
        <p>{data.total} products available</p>
      </div>
      <div className="product-grid">
        {data.products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  );
}

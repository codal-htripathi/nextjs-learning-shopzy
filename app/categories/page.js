import Link from "next/link";
import { getCategories } from "../lib/api";

export const metadata = {
  title: "Categories",
  description: "Browse products by category at Shopzy.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <section className="section container">
      <div className="page-heading">
        <span className="eyebrow">Find your style</span>
        <h1>Shop by category</h1>
      </div>
      <div className="category-grid category-grid-large">
        {categories.map((category) => (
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
  );
}

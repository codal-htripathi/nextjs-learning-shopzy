import { getProducts } from "../lib/api";
import ProductBrowser from "../components/ProductBrowser";

export const metadata = {
  title: "All Products",
  description: "Browse the complete Shopzy demo product catalog.",
};

export default async function ProductsPage() {
  const data = await getProducts({ limit: 12 });

  return (
    <section className="section container">
      <div className="page-heading">
        <span className="eyebrow">The full collection</span>
        <h1>Shop all products</h1>
        <p>Discover {data.total} products from the DummyJSON catalog.</p>
      </div>
      <ProductBrowser initialProducts={data.products} initialTotal={data.total} />
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { getProduct, getProducts } from "../../lib/api";
import AddToCart from "../../components/AddToCart";

export async function generateStaticParams() {
  const data = await getProducts({ limit: 100 });
  return data.products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [{ url: product.thumbnail, alt: product.title }],
    },
  };
}

export const dynamicParams = false;

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <section className="section container">
      <Link className="back-link" href="/products">← Back to products</Link>
      <div className="detail-grid">
        <div className="detail-image">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="detail-content">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-rating">
            <span>★ {product.rating}</span>
            <span>{product.reviews?.length || 0} reviews</span>
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price">
            <strong>${product.price}</strong>
            {product.discountPercentage > 0 && (
              <span>{Math.round(product.discountPercentage)}% off</span>
            )}
          </div>
          <p className="stock-status">
            {product.availabilityStatus || "In stock"}
          </p>
          <AddToCart product={product} large />
        </div>
      </div>
    </section>
  );
}

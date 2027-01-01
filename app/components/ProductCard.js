import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddToCart";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link className="product-image" href={`/products/${product.id}`}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span>★ {product.rating?.toFixed(1)}</span>
        </div>
        <Link href={`/products/${product.id}`}>
          <h3>{product.title}</h3>
        </Link>
        <div className="product-bottom">
          <strong>${product.price}</strong>
          <AddToCart product={product} />
        </div>
      </div>
    </article>
  );
}

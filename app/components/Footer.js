import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand brand-light" href="/">
            Shop<span>zy</span>
          </Link>
          <p>A Next.js practice storefront powered by DummyJSON.</p>
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/products">Products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/search">Search</Link>
        </div>
        <div>
          <strong>Project</strong>
          <a href="https://nextjs.org" target="_blank" rel="noreferrer">Next.js</a>
          <a href="https://dummyjson.com" target="_blank" rel="noreferrer">DummyJSON</a>
        </div>
      </div>
    </footer>
  );
}

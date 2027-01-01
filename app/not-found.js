import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container empty-cart">
      <span className="eyebrow">404</span>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button button-primary" href="/">
        Back to Shopzy
      </Link>
    </section>
  );
}

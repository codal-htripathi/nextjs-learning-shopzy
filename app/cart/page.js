import CartPageClient from "../components/CartPageClient";

export const metadata = {
  title: "Shopping Cart",
  description: "Review products in your Shopzy shopping bag.",
};

export default function CartPage() {
  return (
    <section className="section container">
      <div className="page-heading">
        <span className="eyebrow">Your bag</span>
        <h1>Shopping cart</h1>
      </div>
      <CartPageClient />
    </section>
  );
}

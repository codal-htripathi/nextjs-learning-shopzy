"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartPageClient() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  if (!items.length) {
    return (
      <div className="empty-cart">
        <h2>Your bag is empty</h2>
        <p>Start exploring the Shopzy collection.</p>
        <Link className="button button-primary" href="/products">
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="cart-items">
        {items.map((item) => (
          <article className="cart-item" key={item.id}>
            <div className="cart-image">
              <Image src={item.thumbnail} alt={item.title} fill sizes="120px" />
            </div>
            <div className="cart-item-info">
              <Link href={`/products/${item.id}`}><h2>{item.title}</h2></Link>
              <strong>${item.price}</strong>
            </div>
            <div className="quantity">
              <button
                type="button"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                aria-label={`Decrease ${item.title} quantity`}
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                aria-label={`Increase ${item.title} quantity`}
              >
                +
              </button>
            </div>
            <button
              className="remove-button"
              type="button"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </article>
        ))}
        <button className="remove-button" type="button" onClick={clearCart}>
          Clear cart
        </button>
      </div>
      <aside className="cart-summary">
        <h2>Order summary</h2>
        <div><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
        <div><span>Shipping</span><strong>Free</strong></div>
        <hr />
        <div className="summary-total"><span>Total</span><strong>${subtotal.toFixed(2)}</strong></div>
        <button className="button button-primary checkout-button" type="button">
          Demo checkout
        </button>
      </aside>
    </div>
  );
}

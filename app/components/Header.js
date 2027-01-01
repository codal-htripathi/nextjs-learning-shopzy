"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";

export default function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  const links = [
    ["Products", "/products"],
    ["Categories", "/categories"],
    ["Search", "/search"],
  ];

  return (
    <header className="header">
      <div className="container nav">
        <Link className="brand" href="/" aria-label="Shopzy home">
          Shop<span>zy</span>
        </Link>
        <nav aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link
              className={pathname === href ? "nav-link active" : "nav-link"}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="cart-link" href="/cart" aria-label={`Cart with ${itemCount} items`}>
          <span aria-hidden="true">Bag</span>
          <b>{itemCount}</b>
        </Link>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToCart({ product, large = false }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      className={large ? "button button-primary add-large" : "add-button"}
      onClick={handleAdd}
      type="button"
    >
      {added ? "Added" : large ? "Add to bag" : "Add"}
    </button>
  );
}

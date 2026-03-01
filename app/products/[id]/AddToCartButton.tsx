

"use client";

import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { add } from "@/store/cartSlice";
import { Product } from "@/data/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useDispatch<AppDispatch>();
  const addToCart = (product: Product) => dispatch(add({ product }));
  return (
    <button
      type="button"
      onClick={() => addToCart(product)}
      className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-base font-medium text-white transition-colors hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 sm:w-auto sm:px-8"
    >
      Add to cart
    </button>
  );
}

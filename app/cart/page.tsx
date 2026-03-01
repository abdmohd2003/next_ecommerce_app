
import Link from "next/link"; 
import CartContent from "./CartContent";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">Your cart</h1>
      <CartContent />
    </div>
  );
}

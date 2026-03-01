

import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import AddToCartButton from "./AddToCartButton";

interface PageProps {
  params: { id: string };
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = params;
  const product = products.find((p) => p.id === id);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-2 text-2xl font-bold text-brand-600">
            ${product.price.toFixed(2)}
          </p>
          {product.description && (
            <p className="mt-4 text-slate-600">{product.description}</p>
          )}
         
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/categories";
import { CategoryArt } from "./CategoryArt";

export function ProductImage({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const category = getCategory(product.category);
  return (
    <div className={`relative aspect-[4/5] overflow-hidden ${product.image ? "bg-white" : "bg-cream-deep"} ${className}`}>
      {product.image ? (
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain p-6"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#FFFFFF_0%,#F5EFE6_45%,#EAE0D1_100%)]">
          <div className="absolute inset-4 border border-gold/15" />
          <CategoryArt slug={product.category} className="h-16 w-16 text-gold sm:h-20 sm:w-20" />
          <span className="mt-5 text-[10px] uppercase tracking-[0.35em] text-ink/40">{category?.shortName}</span>
          <span className="sr-only">Product image coming soon</span>
        </div>
      )}
    </div>
  );
}

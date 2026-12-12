import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { ProductCard } from "@/components/products/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data/products";

interface FeaturedProductsProps {
  standalone?: boolean;
}

export default function FeaturedProducts({
  standalone = false,
}: FeaturedProductsProps) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section
      id="featured-products"
      className="relative mx-auto w-full max-w-7xl px-6 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="brand" className="mb-4">
            <Sparkles className="size-3" />
            {standalone ? "Explore the Community" : "Discover & Explore"}
          </Badge>

          <Heading className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {standalone ? "Explore Products" : "Featured Products"}
          </Heading>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Discover innovative products, creative ideas, and exciting projects
            built by our community.
          </p>
        </div>

        {!standalone && (
          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            render={<Link href="/products" />}
            className="w-fit"
          >
            View All Projects
            <ArrowRight className="size-4" />
          </Button>
        )}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} variant="grid" />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-muted-foreground">No products available yet.</p>
        </div>
      )}
    </section>
  );
}

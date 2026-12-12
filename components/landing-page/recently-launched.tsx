import { ArrowRight, Rocket } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

import { ProductCard } from "@/components/products/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data/products";

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const WEEK_IN_MS = 7 * DAY_IN_MS;
const relativeTime = new Intl.RelativeTimeFormat("en", { numeric: "always" });

function formatLaunchTime(age: number) {
  const days = Math.floor(age / DAY_IN_MS);
  return days === 0 ? "Less than a day ago" : relativeTime.format(-days, "day");
}

async function getRecentProducts() {
  await connection();
  const now = Date.now();
  return products
    .map((product) => ({ product, age: now - Date.parse(product.launchedAt) }))
    .filter(({ age }) => age >= 0 && age <= WEEK_IN_MS)
    .sort((a, b) => a.age - b.age);
}

async function RecentProducts() {
  const recentProducts = await getRecentProducts();

  if (recentProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-brand/10 text-brand-light">
          <Rocket className="size-7" />
        </div>

        <h3 className="text-lg font-semibold text-foreground">
          No recent launches
        </h3>

        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          No products have been launched in the past 7 days. Be the first to
          share your latest creation!
        </p>

        <Button
          variant="gradient"
          nativeButton={false}
          render={<Link href="/submit" />}
          className="mt-6"
        >
          Launch Your Project
          <ArrowRight className="size-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {recentProducts.map(({ product, age }) => (
        <ProductCard
          key={product.id}
          product={product}
          variant="list"
          launchTime={formatLaunchTime(age)}
          showNewLaunch
        />
      ))}
    </div>
  );
}

export default function RecentlyLaunched() {
  return (
    <section
      id="recently-launched"
      className="relative mx-auto w-full max-w-7xl px-6 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="brand" className="mb-4">
            <Rocket className="size-3" />
            Fresh Launches
          </Badge>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Recently Launched
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore the latest products launched by our community in the past 7
            days.
          </p>
        </div>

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
      </div>

      <Suspense fallback={null}>
        <RecentProducts />
      </Suspense>
    </section>
  );
}

import { ArrowRight, ChevronDown, ChevronUp, Clock, Star } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  variant: "grid" | "list";
  launchTime?: string;
  showNewLaunch?: boolean;
}

const voteButtonClass =
  "flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors focus-visible:outline-2 focus-visible:outline-ring";

export function ProductCard({
  product,
  variant,
  launchTime,
  showNewLaunch = false,
}: ProductCardProps) {
  const isList = variant === "list";

  return (
    <article
      className={cn(
        "group flex flex-col rounded-2xl border border-border bg-card transition-all duration-300 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 motion-reduce:transition-none",
        isList ? "p-5 sm:p-6" : "p-6 motion-safe:hover:-translate-y-1",
      )}
    >
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-4">
        <div>
          <div className={cn(isList && "flex flex-wrap items-center gap-3")}>
            <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-brand-light">
              {product.name}
            </h3>
            {product.isFeatured && (
              <Badge variant="warning" className={cn(!isList && "mt-2")}>
                <Star className="size-3 fill-current" aria-hidden="true" />
                Featured
              </Badge>
            )}
          </div>
          {launchTime && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3.5" aria-hidden="true" />
              <time dateTime={product.launchedAt}>{launchTime}</time>
            </div>
          )}
        </div>

        <div
          className={cn(
            "col-start-2 row-start-1 flex min-w-14 flex-col items-center justify-center rounded-xl border border-brand/20 bg-brand/5 px-2 py-1.5 transition-colors group-hover:border-brand/40",
            isList && "row-span-2",
          )}
        >
          <button
            type="button"
            aria-label={`Upvote ${product.name}`}
            className={cn(
              voteButtonClass,
              "hover:bg-brand/15 hover:text-brand-light",
            )}
          >
            <ChevronUp className="size-5" aria-hidden="true" />
          </button>
          <span className="py-0.5 text-sm font-semibold text-foreground tabular-nums">
            {product.votes}
            <span className="sr-only"> votes</span>
          </span>
          <button
            type="button"
            aria-label={`Downvote ${product.name}`}
            className={cn(
              voteButtonClass,
              "hover:bg-destructive/10 hover:text-destructive",
            )}
          >
            <ChevronDown className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p
          className={cn(
            "col-start-1 row-start-2 text-sm leading-relaxed text-muted-foreground",
            isList ? "sm:text-base" : "col-span-2",
          )}
        >
          {product.description}
        </p>
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center gap-x-4 gap-y-3",
          isList ? "mt-4" : "mt-5 border-t border-border pt-4",
        )}
      >
        <div
          className={cn("flex flex-wrap items-center gap-2", isList && "basis-full")}
        >
          {product.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="border-border text-muted-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>
        {isList && (
          <div aria-hidden="true" className="mt-2 basis-full border-t border-border" />
        )}
        {showNewLaunch && (
          <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
            <span aria-hidden="true" className="size-2 rounded-full bg-current" />
            New Launch
          </span>
        )}
        <Link
          href={`/products/${product.id}`}
          aria-label={`View Project: ${product.name}`}
          className="group/link ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-sm text-sm font-medium text-brand-light transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          View Project
          <ArrowRight
            className="size-4 motion-safe:transition-transform motion-safe:group-hover/link:translate-x-1 motion-safe:group-focus-visible/link:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

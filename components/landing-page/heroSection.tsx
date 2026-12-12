import Link from "next/link";
import { ArrowRight, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Statscard from "./statscard";

const Herosection = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0"
      />

      {/* Hero Section */}
      <section className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-24 text-center sm:pt-28 lg:pt-32">
        {/* Community Badge */}
        <Badge variant="brand" size="lg" className="mb-8">
          <Sparkles className="size-4" />A community for builders and innovators
        </Badge>

        {/* Hero Heading */}
        <h1 className="max-w-5xl text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Share what you build.
          <span className="text-gradient mt-2 block">
            Discover what&apos;s next.
          </span>
        </h1>

        {/* Hero Description */}
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          A community platform to discover and showcase innovative apps, AI
          tools, SaaS products, and creative projects. Connect with builders and
          get meaningful feedback.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Button
            variant="gradient"
            size="lg"
            nativeButton={false}
            render={<Link href="/submit" />}
            className="w-full sm:w-auto"
          >
            <Plus className="size-5" />
            Launch Your Project
          </Button>

          <Button
            variant="outline"
            size="lg"
            nativeButton={false}
            render={<Link href="/products" />}
            className="w-full sm:w-auto"
          >
            Explore Projects
            <ArrowRight className="size-5" />
          </Button>
        </div>

        {/* Supporting Text */}
        <p className="mt-6 text-sm text-muted-foreground">
          Real builders. Authentic launches. Genuine feedback.
        </p>
      </section>
      <Statscard />
    </main>
  );
};

export default Herosection;

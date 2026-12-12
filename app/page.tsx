import FeaturedProducts from "@/components/landing-page/featured-products";
import Herosection from "../components/landing-page/heroSection";
import RecentlyLaunched from "@/components/landing-page/recently-launched";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Herosection />
      <FeaturedProducts />
      <RecentlyLaunched />
    </main>
  );
}

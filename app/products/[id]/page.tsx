import { Suspense } from "react";

export default function ProductPage({ params }: PageProps<"/products/[id]">) {
  return (
    <main>
      <Suspense fallback={<p>Loading product…</p>}>
        {params.then(({ id }) => <h1>Product {id}</h1>)}
      </Suspense>
    </main>
  );
}

import { Suspense } from "react";
import ProductDetailView from "@/Components/Resources/ProductDetailView";

async function ProductContent({ params }) {
  const { slug } = await params;
  return <ProductDetailView slug={slug} />;
}

export default function ProductDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="px-6 py-20 text-center text-sm text-stone-600">
          Loading product...
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
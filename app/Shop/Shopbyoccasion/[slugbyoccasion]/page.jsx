import { Suspense } from "react";
import ShopOccasionView from "@/Components/Resources/ShopOccasionView";

async function OccasionContent({ params }) {
  const { slugbyoccasion } = await params;
  return <ShopOccasionView occasionSlug={slugbyoccasion} />;
}

export default function ShopByOccasionSlugPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="px-6 py-14 text-sm text-stone-600">
          Loading occasion gifts...
        </div>
      }
    >
      <OccasionContent params={params} />
    </Suspense>
  );
}

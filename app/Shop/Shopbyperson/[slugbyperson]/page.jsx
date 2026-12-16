import { Suspense } from "react";
import ShopPersonView from "@/Components/Resources/ShopPersonView";

async function PersonContent({ params }) {
  const { slugbyperson } = await params;
  return <ShopPersonView personSlug={slugbyperson} />;
}

export default function ShopByPersonSlugPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="px-6 py-14 text-sm text-stone-600">
          Loading gifts...
        </div>
      }
    >
      <PersonContent params={params} />
    </Suspense>
  );
}

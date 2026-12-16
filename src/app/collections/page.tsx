import { Suspense } from "react";
import type { Metadata } from "next";
import { COLLECTIONS, MATERIALS, PRODUCT_TYPES, ROOMS } from "@/lib/data";
import {
  CollectionBrowser,
  type Filters,
} from "@/components/CollectionBrowser";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Browse furniture and decor, made to order and personalised.",
};

function pick<T extends string>(
  v: string | string[] | undefined,
  allowed: readonly T[],
) {
  const s = Array.isArray(v) ? v[0] : v;
  return allowed.find((a) => a === s);
}

async function Browser({
  searchParams,
}: {
  searchParams: PageProps<"/collections">["searchParams"];
}) {
  const sp = await searchParams;

  const initial: Filters = {
    type: pick(sp.type, PRODUCT_TYPES),
    material: pick(sp.material, MATERIALS),
    room: pick(sp.room, ROOMS),
    collection: pick(
      sp.collection,
      COLLECTIONS.map((c) => c.slug),
    ),
    custom: sp.custom === "1",
  };

  return (
    <CollectionBrowser
      initial={initial}
      initialView={sp.view === "grid" ? "grid" : "explore"}
    />
  );
}

export default function CollectionsPage(props: PageProps<"/collections">) {
  return (
    <Suspense fallback={<CollectionBrowser initial={{}} initialView="explore" />}>
      <Browser searchParams={props.searchParams} />
    </Suspense>
  );
}

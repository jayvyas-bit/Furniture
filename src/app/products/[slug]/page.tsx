import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BRAND, PRODUCTS } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { specsFor } from "@/lib/specs";
import { ProductHero } from "@/components/ProductHero";
import { ProductTile } from "@/components/ProductTile";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return {};
  const img = product.room ?? product.image;
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.summary, images: [{ url: img, alt: product.name }] },
  };
}

export default function ProductPage(props: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={props.params} />
    </Suspense>
  );
}

// Approximates the final layout so the streamed content doesn't shift it.
function ProductSkeleton() {
  return (
    <div
      aria-hidden
      className="grid gap-10 px-5 pb-16 pt-24 md:px-[1.25rem] md:pt-[8rem] lg:grid-cols-[1.25fr_1fr] lg:gap-[1.25rem]"
    >
      <div className="aspect-[4/5] w-full rounded-[9px] border border-line lg:aspect-auto lg:h-[calc(100svh-12rem)]" />
      <div className="hidden h-[60vh] lg:block" />
    </div>
  );
}

async function ProductDetails({
  params,
}: {
  params: PageProps<"/products/[slug]">["params"];
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const others = PRODUCTS.filter((p) => p.slug !== product.slug);
  const close = others.filter(
    (p) => p.collection === product.collection || p.type === product.type,
  );
  // Top up so the row always has three pieces.
  const related = [...close, ...others.filter((p) => !close.includes(p))].slice(
    0,
    3,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    category: product.type,
    material: product.materials.join(", "),
    image: [product.room, product.image].filter(Boolean).map((u) => `${SITE_URL}${u}`),
    brand: { "@type": "Brand", name: BRAND.name },
    url: `${SITE_URL}/products/${product.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProductHero product={product} specs={specsFor(product)} />

      <section
        aria-label="Related pieces"
        className="px-5 pb-16 md:px-[1.25rem]"
      >
        <p className="label mb-8 border-t border-line pt-8 text-muted">
          (Also consider)
        </p>
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug} className="sd-rise">
              <ProductTile product={p} />
            </li>
          ))}
        </ul>
      </section>

    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { productsInCategory } from "@/data/products";
import { guides } from "@/data/guides";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { Disclosure } from "@/components/Disclosure";
import { CategoryArt } from "@/components/CategoryArt";
import { ArrowRight } from "@/components/Icons";
import { ShopEditCards } from "@/components/ShopEditCards";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.intro };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = productsInCategory(category.slug);
  const isGuides = category.slug === "editorial-guides";
  const isGifts = category.slug === "gifts-under-100";

  return (
    <>
      <section className="border-b border-ink/5 bg-white">
        <div className="mx-auto grid max-w-site gap-10 px-5 py-16 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-20">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-[10px] uppercase tracking-[0.25em] text-ink/40">
              <Link href="/" className="hover:text-gold-dark">Home</Link> <span className="mx-2">/</span> {category.shortName}
            </nav>
            <p className="mt-8 text-[10px] uppercase tracking-luxe text-gold-dark">{category.kicker}</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight text-ink sm:text-6xl">{category.name}</h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/60">{category.intro}</p>
          </Reveal>
          <CategoryArt slug={category.slug} className="hidden h-28 w-28 text-gold lg:block" />
        </div>
      </section>

      {isGifts && (
        <section className="relative overflow-hidden bg-cream">
          <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative mx-auto max-w-site px-5 py-16 lg:px-8 lg:py-24">
            <Reveal>
              <div className="flex flex-col items-center text-center">
                <p className="text-[10px] uppercase tracking-luxe text-gold-dark">Gift edits on Amazon</p>
                <h2 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-5xl">A gift for every moment</h2>
                <span aria-hidden className="mt-6 flex items-center gap-3 text-gold">
                  <span className="h-px w-12 bg-gold/50" />
                  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor"><path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12 4.4 7.6 0 6l4.4-1.6z" /></svg>
                  <span className="h-px w-12 bg-gold/50" />
                </span>
                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/60">
                  From first birthdays to wedding days, start with a collection. Each one opens on Amazon in a new tab.
                </p>
              </div>
            </Reveal>
            <ShopEditCards className="mt-14" />
          </div>
        </section>
      )}

      {isGuides && (
        <section className="mx-auto max-w-site px-5 pt-16 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group flex flex-col border border-ink/10 bg-white p-8 transition hover:border-gold/40"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-dark">{g.label} · {g.readTime}</span>
                <h2 className="mt-4 font-serif text-2xl text-ink">{g.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{g.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-ink/70 group-hover:text-gold-dark">
                  Read <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
          <h2 className="mt-20 font-serif text-3xl text-ink">Tools from the guides</h2>
        </section>
      )}

      <section className="mx-auto max-w-site px-5 py-12 lg:px-8 lg:py-16">
        {isGifts && (
          <Reveal>
            <div className="mb-10 flex flex-col gap-3 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-luxe text-gold-dark">The LEA gift list</p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">Hand-picked gifts we love</h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-ink/55">Each piece is reviewed with styling notes, who it suits and how to care for it.</p>
            </div>
          </Reveal>
        )}
        <ProductGrid products={items} />
        <Disclosure className="mt-10" />
      </section>
    </>
  );
}

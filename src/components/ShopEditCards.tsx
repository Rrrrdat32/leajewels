import Image from "next/image";
import { Reveal } from "./Reveal";
import { ArrowRight } from "./Icons";

export const shopEdits = [
  {
    title: "Gifts for Women Under $100",
    text: "Considered gifts that feel far more special than their price.",
    href: "https://link.amazon/B0dNGEPmP",
    image: "/images/shop/dd48ebd443c29911ae80af6c4c75d812.png",
  },
  {
    title: "Baby Jewelry Under $100",
    text: "Tiny, gentle keepsakes for first birthdays, christenings and new arrivals.",
    href: "https://link.amazon/B0fReEPp3",
    image: "/images/shop/164f7b3c7baf562aa390603400255f32.png",
  },
  {
    title: "Girls' Jewelry Under $100",
    text: "Sweet, wearable pieces for little girls and teens, sized just right.",
    href: "https://link.amazon/B00Ebux3x",
    image: "/images/shop/3765202f81ee011e8b06978aa0342379.png",
  },
  {
    title: "Christmas Jewelry Under $100",
    text: "Festive picks to wrap and place under the tree this season.",
    href: "https://link.amazon/B05gycujz",
    image: "/images/shop/369b9c425fe756a92febffbecd605554.png",
  },
  {
    title: "Wedding Jewelry",
    text: "Bridal sparkle for the big day, the bridal party and the vows that follow.",
    href: "https://link.amazon/B082C9rJP",
    image: "/images/shop/28fcff9647a1ff8197866ebcc391331d.png",
  },
] as const;

export function ShopEditCards({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-5 ${className}`}>
      {shopEdits.map((c, i) => (
        <Reveal key={c.href} delay={i * 0.06}>
          <a
            href={c.href}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="group relative flex aspect-[3/4] h-full flex-col justify-end overflow-hidden bg-ink p-6 text-cream shadow-[0_24px_50px_-30px_rgba(20,20,22,0.6)] ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-25px_rgba(20,20,22,0.7)]"
          >
            <Image
              src={c.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/0" />
            <div className="absolute inset-3 border border-cream/20 transition-colors duration-500 group-hover:border-gold-light/60" />
            <span className="absolute left-6 top-6 text-[10px] tracking-[0.3em] text-cream/80">0{i + 1}</span>
            <div className="relative">
              <h3 className="font-serif text-2xl leading-tight text-cream">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">{c.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold-light">
                Shop on Amazon <ArrowRight className="h-3 w-3 transition-transform duration-500 motion-safe:group-hover:translate-x-1" />
              </span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

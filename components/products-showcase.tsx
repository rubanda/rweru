import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { masata } from "@/lib/brand";

export function ProductsShowcase() {
  const [masataProduct, ...otherProducts] = products;

  return (
    <section id="products" className="site-container section-y border-t border-slate/10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-meta mb-4">RWERU Products</p>
          <h2 className="text-display-s font-sans font-semibold text-slate">
            Products we build and run ourselves
          </h2>
          <p className="mt-4 max-w-[46ch] font-serif text-body-lg text-slate-medium">
            Separate from client work — software RweruSynapse owns and operates,
            from church operations and retail POS to fitness coaching, grooming,
            household, and event rentals.
          </p>
        </div>
        <Link href="/products" className="btn-secondary shrink-0">
          See all products
          <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl bg-oat p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-meta">
              {masataProduct.category} · {masataProduct.status}
            </p>
            <h3 className="mt-4 font-sans text-2xl font-semibold text-slate md:text-3xl">
              {masata.byline}
            </h3>
            <p className="mt-4 max-w-[46ch] font-serif text-base leading-relaxed text-slate-medium md:text-lg">
              {masataProduct.description}
            </p>
            <p className="mt-4 text-sm text-slate-light">{masata.attribution}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={masataProduct.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Visit Masata
                <span aria-hidden>→</span>
              </a>
              <Link href="/products" className="btn-secondary">
                Explore RWERU Products
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate/10 bg-ivory shadow-sm">
              <div className="flex items-center gap-1.5 border-b border-slate/10 px-3 py-2">
                <span className="size-2 rounded-full bg-slate/20" />
                <span className="size-2 rounded-full bg-slate/20" />
                <span className="size-2 rounded-full bg-slate/20" />
                <span className="ml-2 truncate font-mono text-[0.65rem] text-slate-light">
                  {masataProduct.displayUrl}
                </span>
              </div>
              <Image
                src={masataProduct.image}
                alt={`Screenshot of ${masata.byline}`}
                width={1440}
                height={900}
                className="aspect-[16/10] h-auto w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {otherProducts.map((product) => {
          const isExternal = product.href.startsWith("http");

          return (
            <article
              key={product.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate/10 bg-ivory transition-colors hover:border-slate/25"
            >
              <Link
                href={product.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="block overflow-hidden border-b border-slate/10 bg-oat"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={product.image}
                    alt={`Screenshot of ${product.byline}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-meta">
                  {product.category} · {product.status}
                </p>
                <h3 className="mt-2 font-sans text-xl font-semibold text-slate">
                  {product.name}
                </h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-slate-medium">
                  {product.tagline}
                </p>

                <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm font-medium">
                  {isExternal ? (
                    <a
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate transition-colors hover:text-clay"
                    >
                      Visit {product.name}
                      <span aria-hidden>→</span>
                    </a>
                  ) : (
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-1.5 text-slate transition-colors hover:text-clay"
                    >
                      Request demo
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                  <Link
                    href={`/products#${product.slug}`}
                    className="text-xs text-slate-light transition-colors hover:text-slate"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

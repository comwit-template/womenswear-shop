"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";
import { ProductCard } from "@/services/app/_components/product-card";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";
import { LookRail } from "./look-rail";

/** 룩북, 카테고리, 새 상품이 먼저 나오고 그 아래로 배너와 진열이 번갈아 이어진다. */
export function HomeContent({ newArrivals }: { newArrivals: ReactNode }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  if (!home) return null;
  const { banners, categories, collections, looks } = home;
  return (
    <main className="shop-home">
      <h1 className="sr-only">{home.name}</h1>
      {looks.length > 0 && <LookRail looks={looks.slice(0, 6)} />}
      {categories.length > 0 && (
        <nav aria-label={text.categories} className="shop-categories">
          <Link href="/products">{text.allCategories}</Link>
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`}>
              {category.name}
            </Link>
          ))}
        </nav>
      )}
      {newArrivals}
      {Array.from(
        { length: Math.max(banners.length, collections.length) },
        (_, index) => (
          <div key={index}>
            {banners[index] && <Banner banner={banners[index]} />}
            {collections[index] && <Collection {...collections[index]} />}
          </div>
        ),
      )}
      <ShopFooter />
    </main>
  );
}

function Banner({ banner }: { banner: StorefrontView["banners"][number] }) {
  const { alt, color, href, image, mobileImage, text: line, title } = banner;
  return (
    <Link href={href} className="shop-banner" style={{ background: color }}>
      <picture>
        {mobileImage && (
          <source
            media="(max-width: 768px)"
            srcSet={mobileImage.url}
            width={mobileImage.width}
            height={mobileImage.height}
          />
        )}
        <img
          src={image.url}
          width={image.width}
          height={image.height}
          alt={title ? "" : alt}
          loading="lazy"
        />
      </picture>
      {title && (
        <span>
          <strong>{title}</strong>
          {line && <small>{line}</small>}
        </span>
      )}
    </Link>
  );
}

function Collection({
  image,
  products,
  title,
}: StorefrontView["collections"][number]) {
  return (
    <section className="shop-section">
      <h2>{title}</h2>
      <ul className="shop-product-grid">
        {image && (
          <li className="shop-section-photo">
            <img
              src={image.url}
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
            />
          </li>
        )}
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

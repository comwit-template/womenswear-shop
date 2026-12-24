import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import type { StorefrontView } from "@/lib/storefront";
const state = vi.hoisted(() => ({
  home: {
    name: "Shop",
    banners: [],
    collections: [],
    categories: [],
    looks: [],
  } as StorefrontView,
}));
vi.mock("@/services/app/state/catalog", () => ({
  useCatalog: (select: (state: unknown) => unknown) =>
    select({ home: { suspend: () => ({ data: state.home }) } }),
}));
import { HomeContent } from "@/services/app/page/home/content";
it("starts with categories and products, then shows administrator banners, and leaves nothing behind when there are none", () => {
  state.home = {
    name: "Shop",
    banners: [
      {
        image: { url: "/test-banner.webp", width: 1200, height: 600 },
        alt: "Registered banner",
        href: "/products",
        enabled: true,
      },
    ],
    collections: [],
    looks: [],
    categories: [
      {
        id: "category",
        name: "Registered category",
        slug: "category",
        image: null,
      },
    ],
  };
  const render = () =>
    renderToStaticMarkup(
      createElement(HomeContent, {
        newArrivals: createElement(
          "section",
          { "data-testid": "products" },
          "Products",
        ),
      }),
    );
  const html = render();
  const order = [
    'aria-label="상품 카테고리"',
    'data-testid="products"',
    "shop-banner",
  ];
  const places = order.map((part) => html.indexOf(part));
  expect(places).toEqual(places.toSorted((a, b) => a - b));
  expect(places[0]).toBeGreaterThan(-1);
  expect(html).toContain('alt="Registered banner"');
  expect(html).toContain('href="/products"');
  state.home.banners = [];
  const empty = render();
  expect(empty).not.toContain("shop-banner");
  expect(empty).not.toContain("<img");
  expect(empty).toContain('data-testid="products"');
});

"use server";
import { createAction } from "@/lib/utils";
import {
  storefrontRepository,
  catalogRepository,
  CommerceError,
} from "@/server/repository";
import {
  storefrontSchema,
  emptyStorefront,
  type StorefrontView,
} from "@/lib/storefront";
import {
  commerceAction,
  presentCategory,
  presentProduct,
} from "@/server/commerce";
import { config } from "@/server/config";
async function findVisible(id: string) {
  try {
    return presentProduct(await catalogRepository.findById(id, true));
  } catch (error) {
    if (error instanceof CommerceError && error.code === "NOT_FOUND")
      return null;
    throw error;
  }
}
async function _find(): Promise<StorefrontView> {
  return commerceAction(async () => {
    const raw = await storefrontRepository.find();
    const content = raw
      ? storefrontSchema.parse(JSON.parse(raw))
      : emptyStorefront();
    // 진열과 룩에 여러 번 나오는 상품도 한 번만 읽는다. 삭제하거나 비공개로 바꾼 상품은 빠진다.
    const ids = new Set([
      ...content.collections.flatMap((section) => section.productIds),
      ...content.looks.flatMap((look) =>
        look.items.map((item) => item.productId),
      ),
    ]);
    const products = new Map(
      await Promise.all(
        [...ids].map(async (id) => [id, await findVisible(id)] as const),
      ),
    );
    const collections = content.collections.map((section) => ({
      title: section.title,
      image: section.image,
      products: [...new Set(section.productIds)].flatMap(
        (id) => products.get(id) ?? [],
      ),
    }));
    const looks = content.looks.map((look) => ({
      ...look,
      items: look.items.flatMap(({ productId, ...item }) => {
        const product = products.get(productId);
        return product ? [{ product, ...item }] : [];
      }),
    }));
    return {
      name: config.SHOP_NAME,
      banners: content.banners.filter((banner) => banner.enabled),
      collections: collections.filter((section) => section.products.length > 0),
      looks: looks.filter((look) => look.items.length > 0),
      categories: (await catalogRepository.findCategories()).map(
        presentCategory,
      ),
    };
  });
}
export const find = createAction(_find);

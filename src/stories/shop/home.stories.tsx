/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Suspense } from "react";
import Home, {
  NewArrivals,
  NewArrivalsSkeleton,
} from "@/services/app/page/home";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import { product, sampleStore } from "../fixtures";
const meta = {
  title: "쇼핑몰/홈",
  parameters: { nextjs: { navigation: { pathname: "/" } } },
  render: () => (
    <TopLevelLayout>
      <Home
        newArrivals={
          <Suspense fallback={<NewArrivalsSkeleton />}>
            <NewArrivals />
          </Suspense>
        }
      />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Sample: Story = {
  name: "견본 상점",
  parameters: { apiMock: { data: sampleStore } },
};
export const BuyLook: Story = {
  name: "룩에서 바로 담기",
  parameters: { apiMock: { data: sampleStore } },
  play: async ({ canvasElement }) => {
    const [look] = sampleStore.storefront.looks;
    const [button] = await within(canvasElement).findAllByRole("button", {
      name: `${look.title} 착용 상품 보기`,
    });
    await userEvent.click(button);
    const sheet = within(
      await within(canvasElement.ownerDocument.body).findByRole("dialog"),
    );
    const all = await sheet.findByRole("button", { name: /상품별 옵션/ });
    await expect(all).toBeDisabled();
    for (const group of sheet.getAllByRole("group", { name: /사이즈/ })) {
      const size = within(group)
        .getAllByRole("button")
        .find((item) => !(item as HTMLButtonElement).disabled);
      if (size) await userEvent.click(size);
    }
    await userEvent.click(
      await sheet.findByRole("button", { name: /모두 담기/ }),
    );
    await expect(
      await sheet.findByText(
        new RegExp(`${look.items.length}개를 장바구니에 담았습니다`),
      ),
    ).toBeVisible();
  },
};
export const ProductsOnly: Story = { name: "배너 없음 · 실제 상품" };
export const ManagedCollection: Story = {
  name: "관리자 진열",
  parameters: {
    apiMock: {
      data: {
        storefront: {
          banners: [],
          looks: [],
          collections: [
            { title: "관리자가 등록한 진열", productIds: [product.id] },
          ],
        },
      },
    },
  },
};
export const Empty: Story = {
  name: "등록 콘텐츠 없음",
  parameters: { apiMock: { mode: "empty" } },
};
export const Loading: Story = {
  name: "불러오는 중",
  parameters: { apiMock: { mode: "loading" } },
};

function exampleBanner(alt: string, color: string, href: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect width="1200" height="400" fill="${color}"/><text x="600" y="225" fill="white" text-anchor="middle" font-size="72">${alt}</text></svg>`;
  return {
    alt,
    href,
    enabled: true,
    image: {
      url: "data:image/svg+xml," + encodeURIComponent(svg),
      width: 1200,
      height: 400,
    },
  };
}
export const ManagedBanners: Story = {
  name: "관리자 배너 순서와 노출",
  parameters: {
    apiMock: {
      data: {
        storefront: {
          banners: [
            exampleBanner("첫 배너", "#354a63", "/products"),
            {
              ...exampleBanner("비공개 배너", "#323232", "/products"),
              enabled: false,
            },
            exampleBanner("두 번째 배너", "#455749", "/products/" + product.id),
          ],
          collections: [],
          looks: [],
        },
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("link", { name: "첫 배너" }),
    ).toBeVisible();
    await expect(canvas.queryByAltText("비공개 배너")).toBeNull();
    await expect(
      canvas.getByRole("link", { name: "두 번째 배너" }),
    ).toHaveAttribute("href", "/products/" + product.id);
  },
};

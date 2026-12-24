import { buildMetadata } from "@/lib/seo";
import Products from "@/services/app/page/products";

export const metadata = buildMetadata({
  title: "전체 상품",
  description: "겉옷, 상의, 하의, 원피스, 가방과 신발을 골라 보세요.",
  path: "/products",
});

export default function Page({ searchParams }: PageProps<"/products">) {
  return <Products searchParams={searchParams} />;
}

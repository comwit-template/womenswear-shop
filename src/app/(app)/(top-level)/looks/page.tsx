import { buildMetadata } from "@/lib/seo";
import Looks from "@/services/app/page/looks";

export const metadata = buildMetadata({
  title: "룩북",
  description:
    "룩 사진에서 마음에 드는 옷을 눌러 색과 치수를 고르고 바로 담아 보세요.",
  path: "/looks",
});

export default function Page() {
  return <Looks />;
}

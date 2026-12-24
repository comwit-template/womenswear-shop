"use client";

import { storefrontText as text } from "@/lib/ui-text";
import { Look } from "@/services/app/_components/look";
import { useLookSheet } from "@/services/app/_components/look-sheet";
import { useCatalog } from "@/services/app/state/catalog";

/** 이 옷이 나온 룩. 상세에서도 같은 시트로 함께 입은 옷을 담는다. */
export function WornIn({ productId }: { productId: string }) {
  const looks = useCatalog((state) => state.home.suspend()).data?.looks?.filter(
    (look) => look.items.some((item) => item.product.id === productId),
  );
  const { pick, sheet } = useLookSheet();
  if (!looks?.length) return null;
  return (
    <section className="mw-worn-in">
      <h2>{text.wornIn}</h2>
      <ul>
        {looks.slice(0, 4).map((look) => (
          <li key={look.image.url}>
            <Look look={look} onPick={pick} />
          </li>
        ))}
      </ul>
      {sheet}
    </section>
  );
}

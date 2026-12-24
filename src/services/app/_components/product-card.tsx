"use client";

import Link from "next/link";
import { isSoldOut, type ProductView } from "@/lib/commerce";
import { Skeleton } from "@/lib/components/ui/skeleton";

/**
 * 상품 카드(목록·홈 공용). 첫 사진은 옷만, 마우스를 올리면 두 번째 사진(입은 모습)이 나온다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({ product }: { product: ProductView }) {
  const [cut, worn] = product.images;
  const colors = product.detail.swatches.filter(({ color }) => color);
  return (
    <Link href={`/products/${product.id}`} className="mw-card">
      <div>
        {[cut, worn].map(
          (image) =>
            image && (
              <img
                key={image.url}
                src={image.thumb ?? image.url}
                width={image.width}
                height={image.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ),
        )}
      </div>
      <p>{product.name}</p>
      <p>
        <strong>{product.priceLabel}</strong>
        {isSoldOut(product) && <em>품절</em>}
        {colors.length > 1 && (
          <span aria-label={`색 ${colors.length}가지`}>
            {colors.map(({ value, color }) => (
              <i key={value} style={{ background: color }} />
            ))}
          </span>
        )}
      </p>
    </Link>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden>
      <Skeleton className="aspect-[4/5] w-full rounded-none" />
      <Skeleton className="mt-3 h-5 w-3/4" />
      <Skeleton className="mt-1 h-5 w-16" />
    </div>
  );
}

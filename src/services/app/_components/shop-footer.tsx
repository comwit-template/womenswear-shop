import Link from "next/link";
import { shopInfo } from "@/lib/shop-info";
import { sampleShop } from "@/lib/shop-mode";

/** 가게 정보. 내용은 `src/lib/shop-info.ts` 에서 고친다. */
export function ShopFooter() {
  return (
    <footer className="shop-footer">
      <div>
        <p>
          <a href={`tel:${shopInfo.phone}`}>{shopInfo.phone}</a>
          <br />
          <a href={`mailto:${shopInfo.email}`}>{shopInfo.email}</a>
          {shopInfo.hours && (
            <>
              <br />
              {shopInfo.hours}
            </>
          )}
        </p>
        <p>
          <Link href="/looks">룩북</Link>
          <br />
          <Link href="/products">전체 상품</Link>
          <br />
          <Link href="/account">내 계정</Link>
        </p>
        <p>
          {shopInfo.company} · 대표 {shopInfo.owner}
          <br />
          사업자등록번호 {shopInfo.businessNumber} · 통신판매업{" "}
          {shopInfo.mailOrderNumber}
          <br />
          {shopInfo.address}
          {sampleShop && (
            <>
              <br />
              견본 상점이에요. 실제로 주문되거나 결제되지 않아요.
            </>
          )}
        </p>
      </div>
      <strong aria-hidden="true">{shopInfo.name}</strong>
    </footer>
  );
}

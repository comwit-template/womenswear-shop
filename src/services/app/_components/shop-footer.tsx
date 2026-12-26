import Link from "next/link";
import { shopInfo } from "@/lib/shop-info";
import { sampleShop } from "@/lib/shop-mode";

/** 가게 정보. 내용은 `src/lib/shop-info.ts` 에서 고친다. */
export function ShopFooter() {
  return (
    <footer className="shop-footer">
      <div>
        {!sampleShop && (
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
        )}
        <p>
          <Link href="/looks">룩북</Link>
          <br />
          <Link href="/products">전체 상품</Link>
          <br />
          <Link href="/account">내 계정</Link>
        </p>
        {sampleShop ? (
          <p>
            견본 주문은 이 브라우저에만 저장합니다.
            <br />
            실제 주문 접수, 결제, 배송은 없습니다.
          </p>
        ) : (
          <p>
            {shopInfo.company} · 대표 {shopInfo.owner}
            <br />
            사업자등록번호 {shopInfo.businessNumber} · 통신판매업{" "}
            {shopInfo.mailOrderNumber}
            <br />
            {shopInfo.address}
          </p>
        )}
      </div>
      <strong aria-hidden="true">{shopInfo.name}</strong>
    </footer>
  );
}

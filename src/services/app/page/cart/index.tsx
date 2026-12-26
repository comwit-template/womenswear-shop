"use client";
import { sampleShop } from "@/lib/shop-mode";
import Link from "next/link";
import { MinusIcon, PlusIcon } from "@comwit/ui/icons";
import { formatMoney } from "@/lib/commerce";
import { useHydrated } from "@/lib/use-hydrated";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { Alert } from "@/lib/components/ui/alert";
export default function Cart() {
  const me = useUser((s) => s.me.data);
  return (
    <AppScreen>
      <main className="shop-section mw-cart">
        <h1 className="shop-page-title">장바구니</h1>
        {me ? (
          <CartItems userId={me.id} />
        ) : (
          <Button asChild>
            <Link href="/login">로그인하고 장바구니 보기</Link>
          </Button>
        )}
      </main>
    </AppScreen>
  );
}
function CartItems({ userId }: { userId: string }) {
  const state = useCart((s) => ({
    cart: s.cart.load(userId),
    error: s.error,
    busy: s.isSaving,
    actions: s.actions,
  }));
  const hydrated = useHydrated();
  const cart = hydrated ? state.cart.data : null;
  if (state.cart.isError)
    return (
      <Alert tone="destructive">
        장바구니를 불러오지 못했습니다.
        <Button onClick={() => void state.actions.refresh()}>다시 시도</Button>
      </Alert>
    );
  if (!cart) return <p role="status">장바구니를 불러오는 중…</p>;
  return (
    <>
      {state.error && <Alert tone="destructive">{state.error}</Alert>}
      {cart.items.length === 0 ? (
        <div className="shop-empty">
          <p>장바구니가 비어 있습니다.</p>
          <Button size="lg" asChild>
            <Link href="/looks">룩북 보기</Link>
          </Button>
        </div>
      ) : (
        <>
          <ul className="shop-cart-list">
            {cart.items.map((item) => (
              <li key={item.skuId}>
                {item.image && (
                  <Link href={`/products/${item.productId}`}>
                    <img
                      src={item.image.thumb ?? item.image.url}
                      width={item.image.width}
                      height={item.image.height}
                      alt=""
                    />
                  </Link>
                )}
                <div>
                  <h2>
                    <Link href={`/products/${item.productId}`}>
                      {item.name}
                    </Link>
                  </h2>
                  <p>{item.optionLabel}</p>
                  <strong>{item.priceLabel}</strong>
                  {!item.purchasable && (
                    <p className="text-destructive">품절 또는 구매 불가</p>
                  )}
                </div>
                <div className="mw-quantity">
                  <Button
                    variant="plain"
                    size="none"
                    aria-label={`${item.name} 수량 줄이기`}
                    disabled={state.busy || item.quantity <= 1}
                    onClick={() =>
                      void state.actions.setQuantity(
                        item.skuId,
                        item.quantity - 1,
                      )
                    }
                  >
                    <MinusIcon />
                  </Button>
                  <output aria-label={`${item.name} 수량`}>
                    {item.quantity}
                  </output>
                  <Button
                    variant="plain"
                    size="none"
                    aria-label={`${item.name} 수량 늘리기`}
                    disabled={
                      state.busy ||
                      item.quantity >= Math.min(99, item.available)
                    }
                    onClick={() =>
                      void state.actions.setQuantity(
                        item.skuId,
                        item.quantity + 1,
                      )
                    }
                  >
                    <PlusIcon />
                  </Button>
                </div>
                <Button
                  variant="plain"
                  size="none"
                  className="mw-remove"
                  aria-label={`${item.name} 삭제`}
                  disabled={state.busy}
                  onClick={() => void state.actions.setQuantity(item.skuId, 0)}
                >
                  삭제
                </Button>
              </li>
            ))}
          </ul>
          <div className="shop-cart-total">
            <dl>
              <div>
                <dt>상품 금액</dt>
                <dd>{formatMoney(cart.subtotal)}</dd>
              </div>
              <div>
                <dt>배송비</dt>
                <dd>{formatMoney(cart.shippingFee)}</dd>
              </div>
              <div>
                <dt>합계</dt>
                <dd>{cart.totalLabel}</dd>
              </div>
            </dl>
            {state.busy || cart.items.some((item) => !item.purchasable) ? (
              <Button size="lg" disabled>
                {sampleShop ? "견본 주문서 보기" : "주문서 보기"}
              </Button>
            ) : (
              <Button size="lg" asChild>
                <Link href="/checkout">
                  {sampleShop ? "견본 주문서 보기" : "주문서 보기"}
                </Link>
              </Button>
            )}
          </div>
        </>
      )}
    </>
  );
}

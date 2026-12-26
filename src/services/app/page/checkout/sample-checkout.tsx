"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHydrated } from "@/lib/use-hydrated";
import { useCart } from "@/services/app/state/cart";
import { useCheckout } from "@/services/app/state/checkout";
import { useUser } from "@/services/app/state/user";
import { Button } from "@/lib/components/ui/button";
import { OrderLines } from "./order-lines";

/** 견본 상점의 주문서. 배송지와 결제를 묻지 않고 이 브라우저에만 주문을 남긴다. */
export function SampleCheckout() {
  const hydrated = useHydrated();
  const router = useRouter();
  const shopper = useUser((s) => s.me.data);
  const { cart, cartActions } = useCart((s) => ({
    cart: shopper ? s.cart.load(shopper.id) : s.cart,
    cartActions: s.actions,
  }));
  const { actions, pending, error } = useCheckout((s) => ({
    actions: s.actions,
    pending: s.isSaving,
    error: s.error,
  }));
  if (cart.isError)
    return (
      <p role="alert">
        장바구니를 불러오지 못했습니다.{" "}
        <Link href="/cart">장바구니로 돌아가기</Link>
      </p>
    );
  if (!hydrated || !cart.data)
    return <p role="status">주문서를 불러오는 중…</p>;
  if (!cart.data.items.length)
    return (
      <div className="mx-auto max-w-xl space-y-5 px-5 py-12">
        <p>주문할 상품이 없습니다.</p>
        <Link href="/cart">장바구니로 돌아가기</Link>
      </div>
    );
  return (
    <section className="shop-checkout mx-auto max-w-xl space-y-5 px-5 py-8">
      <h1 className="text-display-sm">견본 주문서</h1>
      <OrderLines items={cart.data.items} shippingFee={cart.data.shippingFee} />
      <p className="rounded-card bg-muted p-4 text-body-sm">
        이 브라우저에만 견본 주문을 저장합니다. 실제 주문 접수, 결제, 배송은
        없습니다.
      </p>
      {error && (
        <p role="alert">
          {error} <Link href="/cart">장바구니 확인</Link>
        </p>
      )}
      {cart.data.items.some((line) => !line.purchasable) && (
        <p role="alert">
          주문할 수 없는 상품이 있습니다.{" "}
          <Link href="/cart">장바구니 확인</Link>
        </p>
      )}
      <Button
        className="w-full"
        size="lg"
        disabled={pending || cart.data.items.some((line) => !line.purchasable)}
        onClick={async () => {
          const id = await actions.placeSample();
          if (!id) return;
          router.replace("/account/orders/" + id);
          await cartActions.refresh();
        }}
      >
        {cart.data.totalLabel} 견본 주문 저장
      </Button>
    </section>
  );
}

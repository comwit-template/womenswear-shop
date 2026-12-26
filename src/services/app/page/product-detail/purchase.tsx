"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MinusIcon, PlusIcon } from "@comwit/ui/icons";
import {
  chosenSku,
  firstChoice,
  formatMoney,
  isSoldOut,
  type Choice,
  type ProductView,
} from "@/lib/commerce";
import { Alert } from "@/lib/components/ui/alert";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import { OptionPicker } from "@/services/app/_components/option-picker";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";

export function Purchase({
  product,
  mobile,
  onChoose,
}: {
  product: ProductView;
  mobile: boolean;
  onChoose?(choice: Choice): void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(() =>
    firstChoice(product, product.detail.swatches[0]?.value),
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const me = useUser((s) => s.me.data);
  const sku = chosenSku(product, choice);
  const most = sku ? Math.min(99, sku.available) : 1;
  const soldOut = isSoldOut(product);

  async function submit(buy: boolean) {
    if (!sku || cart.busy) return;
    if (await cart.actions.add(sku.id, Math.min(quantity, most))) {
      setAdded(true);
      setOpen(false);
      if (buy) router.push("/cart");
    }
  }
  const notice = added && (
    <p role="status" className="shop-added">
      장바구니에 담았습니다. <Link href="/cart">장바구니 보기</Link>
    </p>
  );
  const options = (
    <div className="shop-options">
      <OptionPicker
        product={product}
        choice={choice}
        onChange={(next) => {
          setChoice(next);
          setAdded(false);
          onChoose?.(next);
        }}
      />
      <div className="mw-quantity">
        <span>수량</span>
        <Button
          variant="plain"
          size="none"
          aria-label="수량 줄이기"
          disabled={!sku || quantity <= 1}
          onClick={() => setQuantity(quantity - 1)}
        >
          <MinusIcon />
        </Button>
        <output aria-label="수량">{Math.min(quantity, most)}</output>
        <Button
          variant="plain"
          size="none"
          aria-label="수량 늘리기"
          disabled={!sku || quantity >= most}
          onClick={() => setQuantity(quantity + 1)}
        >
          <PlusIcon />
        </Button>
        <strong>
          {sku && formatMoney(sku.price * Math.min(quantity, most))}
        </strong>
      </div>
      {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      {!mobile && notice}
      {!me ? (
        <Button size="lg" asChild>
          <Link href="/login">로그인하고 구매하기</Link>
        </Button>
      ) : (
        <div className="shop-purchase-actions">
          <Button
            size="lg"
            variant="outline"
            disabled={!sku || cart.busy}
            onClick={() => void submit(false)}
          >
            담기
          </Button>
          <Button
            size="lg"
            disabled={!sku || cart.busy}
            onClick={() => void submit(true)}
          >
            {soldOut ? "품절" : "담고 장바구니 보기"}
          </Button>
        </div>
      )}
    </div>
  );
  return mobile ? (
    <>
      {notice}
      <div className="shop-buy-bar">
        <span>{product.priceLabel}</span>
        <Button size="lg" disabled={soldOut} onClick={() => setOpen(true)}>
          {soldOut ? "품절" : "옵션 선택"}
        </Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetContent className="mw-sheet">
          <BottomSheetHeader>
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
          </BottomSheetHeader>
          <div className="min-h-0 overflow-y-auto px-5 pb-6">{options}</div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  ) : (
    options
  );
}

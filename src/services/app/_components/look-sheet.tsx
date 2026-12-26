"use client";

import Link from "next/link";
import { useState } from "react";
import {
  choiceImage,
  chosenSku,
  firstChoice,
  formatMoney,
  isSoldOut,
  type SkuView,
} from "@/lib/commerce";
import { Alert } from "@/lib/components/ui/alert";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetDescription,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";
import { Button } from "@/lib/components/ui/button";
import type { LookView } from "@/lib/storefront";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import type { PickLook } from "./look";
import { OptionPicker } from "./option-picker";

type Picked = { look: LookView; productId?: string };

/** 룩에서 바로 담는 시트. `pick` 을 `Look` 에 넘기고 `sheet` 를 화면 끝에 한 번 놓는다. */
export function useLookSheet() {
  const [picked, setPicked] = useState<Picked>();
  const [open, setOpen] = useState(false);
  const pick: PickLook = (look, productId) => {
    setPicked({ look, productId });
    setOpen(true);
  };
  const sheet = (
    <BottomSheet open={open} onOpenChange={setOpen}>
      <BottomSheetContent className="mw-sheet" showCloseButton>
        {picked && <LookOrder {...picked} />}
      </BottomSheetContent>
    </BottomSheet>
  );
  return { pick, sheet };
}

function LookOrder({ look, productId }: Picked) {
  const me = useUser((state) => state.me.data);
  const cart = useCart((state) => ({
    busy: state.isSaving,
    error: state.error,
    actions: state.actions,
  }));
  const [initialChoices] = useState(() =>
    Object.fromEntries(
      look.items.map(({ product, option }) => [
        product.id,
        firstChoice(product, option),
      ]),
    ),
  );
  const [choices, setChoices] = useState(initialChoices);
  const hasWornColors = look.items.every(
    ({ product, option }) =>
      option && Object.values(initialChoices[product.id]).includes(option),
  );
  const [added, setAdded] = useState<string[]>([]);
  // 누른 옷을 맨 앞에 둔다.
  const products = look.items
    .map((item) => item.product)
    .toSorted(
      (a, b) => Number(b.id === productId) - Number(a.id === productId),
    );
  const buyable = products.filter((product) => !isSoldOut(product));
  const skus = buyable.flatMap(
    (product) => chosenSku(product, choices[product.id]) ?? [],
  );
  const ready = skus.length > 0 && skus.length === buyable.length;

  const remaining = skus.filter((sku) => !added.includes(sku.id));
  const done = ready && remaining.length === 0;

  async function add(list: SkuView[]) {
    for (const sku of list) {
      if (!(await cart.actions.add(sku.id, 1))) return;
      setAdded((before) => [...before, sku.id]);
    }
  }

  return (
    <>
      <div className="mw-order">
        <img
          className="mw-order-photo"
          src={look.image.thumb ?? look.image.url}
          width={look.image.width}
          height={look.image.height}
          alt=""
        />
        <div>
          <header>
            <BottomSheetTitle>{look.title} · 착용 상품</BottomSheetTitle>
            <BottomSheetDescription>
              {hasWornColors ? "모델 착용 색상을 미리 선택했습니다. " : ""}
              옵션을 선택해 주세요.
            </BottomSheetDescription>
          </header>
          <ul>
            {products.map((product) => {
              const choice = choices[product.id];
              const sku = chosenSku(product, choice);
              const image = choiceImage(product, choice);
              const soldOut = isSoldOut(product);
              const addLabel = soldOut
                ? "품절"
                : sku && added.includes(sku.id)
                  ? "+1 담기"
                  : "담기";
              return (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.id}`}
                    aria-label={`${product.name} 자세히`}
                  >
                    {image && (
                      <img
                        src={image.thumb ?? image.url}
                        width={image.width}
                        height={image.height}
                        alt=""
                      />
                    )}
                  </Link>
                  <div>
                    <h3>{product.name}</h3>
                    <p>
                      {sku?.priceLabel ?? product.priceLabel}
                      <span>
                        {
                          product.detail.swatches.find(({ value }) =>
                            Object.values(choice).includes(value),
                          )?.value
                        }
                      </span>
                    </p>
                    <OptionPicker
                      compact
                      product={product}
                      choice={choice}
                      onChange={(next) =>
                        setChoices({ ...choices, [product.id]: next })
                      }
                    />
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={`${product.name} ${addLabel}`}
                    disabled={!me || !sku || cart.busy}
                    onClick={() => sku && void add([sku])}
                  >
                    {addLabel}
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <footer className="mw-order-total">
        {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
        {added.length > 0 && (
          <p role="status">
            {added.length}개를 장바구니에 담았습니다.
            {!done && (
              <>
                {" "}
                <Link href="/cart">장바구니 보기</Link>
              </>
            )}
          </p>
        )}
        {done ? (
          <Button size="lg" asChild>
            <Link href="/cart">장바구니 보기</Link>
          </Button>
        ) : me ? (
          <Button
            size="lg"
            disabled={!ready || cart.busy}
            onClick={() => void add(remaining)}
          >
            {!buyable.length
              ? "품절"
              : ready
                ? `${remaining.length < skus.length ? "남은 " : ""}${remaining.length}개 모두 담기 · ${formatMoney(remaining.reduce((sum, sku) => sum + sku.price, 0))}`
                : "상품별 옵션을 선택해 주세요"}
          </Button>
        ) : (
          <Button size="lg" asChild>
            <Link href="/login">로그인하고 담기</Link>
          </Button>
        )}
      </footer>
    </>
  );
}

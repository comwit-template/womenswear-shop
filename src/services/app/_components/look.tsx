"use client";

import type { MouseEvent } from "react";
import { choiceImage, firstChoice } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import type { LookView } from "@/lib/storefront";

export type PickLook = (look: LookView, productId?: string) => void;

/** 누른 자리에서 가장 가까운 옷. 키보드로 누르면 자리가 없어 첫 옷이 앞에 온다. */
function nearest(look: LookView, event: MouseEvent<HTMLElement>) {
  if (!event.detail) return undefined;
  const box = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width) * 100;
  const y = ((event.clientY - box.top) / box.height) * 100;
  const far = (item: LookView["items"][number]) =>
    Math.hypot(item.x - x, item.y - y);
  return look.items.toSorted((a, b) => far(a) - far(b))[0]?.product.id;
}

/** 룩 한 컷: 기온, 사진, 입은 옷과 가격. 사진 속 옷을 누르면 담는 시트가 열린다. */
export function Look({
  look,
  onPick,
  eager,
}: {
  look: LookView;
  onPick: PickLook;
  eager?: boolean;
}) {
  const { image, items, note, title } = look;
  return (
    <article className="mw-look">
      <h3>
        {note && <b>{note}</b>}
        <span>{title}</span>
      </h3>
      <Button
        variant="plain"
        size="none"
        className="mw-open-look"
        aria-label={`${title} 착용 상품 보기`}
        aria-haspopup="dialog"
        onClick={() => onPick(look)}
      >
        착용 상품 보기
      </Button>
      <div className="mw-photo">
        <Button
          variant="plain"
          size="none"
          aria-label={`${title} 룩에서 옷 고르기`}
          onClick={(event) => onPick(look, nearest(look, event))}
        >
          <img
            src={image.url}
            width={image.width}
            height={image.height}
            alt={`${title} 룩`}
            draggable={false}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
          />
          {items.map(({ product, x, y }) => (
            <i
              key={product.id}
              aria-hidden="true"
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </Button>
      </div>
      <ul>
        {items.map(({ product, option }) => {
          const cut = choiceImage(product, firstChoice(product, option));
          return (
            <li key={product.id}>
              <Button
                variant="plain"
                size="none"
                aria-label={`${product.name} ${product.priceLabel} 고르기`}
                onClick={() => onPick(look, product.id)}
              >
                {cut && (
                  <img
                    src={cut.thumb ?? cut.url}
                    width={cut.width}
                    height={cut.height}
                    alt=""
                    draggable={false}
                    loading={eager ? "eager" : "lazy"}
                  />
                )}
                {product.priceLabel}
              </Button>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

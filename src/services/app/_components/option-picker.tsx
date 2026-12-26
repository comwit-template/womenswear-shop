"use client";

import {
  canChoose,
  choose,
  optionGroups,
  type Choice,
  type ProductView,
} from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";

/** 색과 치수를 고르는 단추. 룩에서 담는 시트와 상세가 함께 쓴다. 품절된 값은 줄을 긋고 막는다. */
export function OptionPicker({
  product,
  choice,
  onChange,
  compact,
}: {
  product: ProductView;
  choice: Choice;
  onChange(choice: Choice): void;
  /** 고를 것이 하나뿐인 옵션은 그리지 않는다. */
  compact?: boolean;
}) {
  const groups = optionGroups(product).filter(
    ({ values }) => !compact || values.length > 1,
  );
  return groups.map(({ name, values }) => {
    const soldOut = values.filter(
      (value) => !canChoose(product, choice, name, value),
    );
    return (
      <fieldset key={name} className="mw-option">
        <legend>
          {name}
          <span>{choice[name] ?? "선택해 주세요"}</span>
        </legend>
        <div>
          {values.map((value) => {
            const color = product.detail.swatches.find(
              (swatch) => swatch.value === value,
            )?.color;
            const available = !soldOut.includes(value);
            return (
              <Button
                key={value}
                variant="plain"
                size="none"
                className={color ? "mw-swatch" : "mw-size"}
                aria-label={`${name} ${value}${available ? "" : " 품절"}`}
                aria-pressed={choice[name] === value}
                disabled={!available}
                onClick={() => onChange(choose(product, choice, name, value))}
              >
                {color ? <span style={{ background: color }} /> : value}
              </Button>
            );
          })}
        </div>
        {soldOut.length > 0 && (
          <p className="mt-1 text-caption text-soft-foreground">
            {soldOut.join(", ")} 품절
          </p>
        )}
      </fieldset>
    );
  });
}

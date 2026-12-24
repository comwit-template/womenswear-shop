"use client";
import { useState } from "react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import type { StorefrontInput } from "@/lib/storefront";
import { ImageField } from "@/services/admin/_components";
import { useAdminCatalog } from "@/services/admin/state/catalog";
import { ProductPicker } from "./product-picker";

type LookInput = StorefrontInput["looks"][number];
const ALL = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};
const round = (value: number) =>
  Math.round(Math.min(100, Math.max(0, value)) * 10) / 10;

/** 룩북: 사진, 기온 같은 짧은 글, 입은 옷과 사진에서 누르는 자리. 앞의 여섯 장이 홈 첫 화면에 선다. */
export function LookEditor({
  looks,
  onChange,
}: {
  looks: LookInput[];
  onChange(looks: LookInput[]): void;
}) {
  const [opened, setOpened] = useState<number | null>(null);
  const update = (index: number, patch: Partial<LookInput>) =>
    onChange(
      looks.map((look, i) => (i === index ? { ...look, ...patch } : look)),
    );
  function move(index: number, offset: number) {
    const next = [...looks];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    setOpened(null);
    onChange(next);
  }
  return (
    <div className="space-y-4">
      <ImageField
        label="룩 사진 추가"
        helperText="세로 사진이 어울려요. 앞의 여섯 장이 홈 첫 화면에 나오고, 전체는 룩북에 나옵니다. 최대 40장."
        disabled={looks.length >= 40}
        onImage={(image) => {
          setOpened(looks.length);
          onChange([...looks, { title: "새 룩", image, items: [] }]);
        }}
      />
      <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {looks.map((look, index) => (
          <li key={look.image.url} className="space-y-2">
            <img
              src={look.image.thumb ?? look.image.url}
              width={look.image.width}
              height={look.image.height}
              alt=""
              className="aspect-[4/5] w-full object-cover"
            />
            <p className="text-label">
              {index + 1}. {look.note} {look.title}
              <span className="block text-caption text-muted-foreground">
                옷 {look.items.length}벌
              </span>
            </p>
            <div className="flex flex-wrap gap-1">
              <Button
                size="sm"
                variant={opened === index ? "default" : "outline"}
                aria-pressed={opened === index}
                aria-label={`룩 ${index + 1} 고치기`}
                onClick={() => setOpened(opened === index ? null : index)}
              >
                고치기
              </Button>
              <Button
                size="sm"
                variant="ghost"
                aria-label={`룩 ${index + 1} 앞으로`}
                disabled={index === 0}
                onClick={() => move(index, -1)}
              >
                앞으로
              </Button>
              <Button
                size="sm"
                variant="ghost"
                aria-label={`룩 ${index + 1} 뒤로`}
                disabled={index === looks.length - 1}
                onClick={() => move(index, 1)}
              >
                뒤로
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {opened !== null && looks[opened] && (
        <LookForm
          key={looks[opened].image.url}
          look={looks[opened]}
          onChange={(patch) => update(opened, patch)}
          onRemove={() => {
            setOpened(null);
            onChange(looks.filter((_, i) => i !== opened));
          }}
        />
      )}
    </div>
  );
}

function LookForm({
  look,
  onChange,
  onRemove,
}: {
  look: LookInput;
  onChange(patch: Partial<LookInput>): void;
  onRemove(): void;
}) {
  const [placing, setPlacing] = useState(0);
  const products = useAdminCatalog((state) => state.list.load(ALL)).data.items;
  const { items } = look;
  const patchItem = (
    index: number,
    patch: Partial<LookInput["items"][number]>,
  ) =>
    onChange({
      items: items.map((item, i) =>
        i === index ? { ...item, ...patch } : item,
      ),
    });
  return (
    <section className="grid gap-6 border border-border p-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Button
          variant="plain"
          size="none"
          className="relative block w-full"
          aria-label="고른 옷의 자리를 사진에서 누르기"
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            if (!event.detail || !items[placing]) return;
            patchItem(placing, {
              x: round(((event.clientX - box.left) / box.width) * 100),
              y: round(((event.clientY - box.top) / box.height) * 100),
            });
          }}
        >
          <img
            src={look.image.url}
            width={look.image.width}
            height={look.image.height}
            alt=""
            className="h-auto w-full"
          />
          {items.map((item, index) => (
            <span
              key={item.productId}
              className="absolute grid size-6 -translate-1/2 place-items-center rounded-full bg-background text-caption data-[on]:bg-primary data-[on]:text-primary-foreground"
              data-on={index === placing || undefined}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
            >
              {index + 1}
            </span>
          ))}
        </Button>
        <p className="text-caption text-muted-foreground">
          옆에서 옷을 고르고 사진 속 그 옷을 누르면 자리가 옮겨져요.
        </p>
      </div>
      <div className="space-y-4">
        <TextField label="룩 이름" required>
          <Input
            value={look.title}
            maxLength={40}
            onChange={(event) => onChange({ title: event.target.value })}
          />
        </TextField>
        <TextField
          label="짧은 글"
          helperText="사진 위에 크게 나옵니다. 예: 18°"
        >
          <Input
            value={look.note ?? ""}
            maxLength={8}
            onChange={(event) => onChange({ note: event.target.value })}
          />
        </TextField>
        <ol className="space-y-3">
          {items.map((item, index) => {
            const product = products.find(({ id }) => id === item.productId);
            const colors = product?.detail.swatches ?? [];
            return (
              <li key={item.productId} className="space-y-1">
                <Button
                  size="sm"
                  variant={index === placing ? "default" : "outline"}
                  aria-pressed={index === placing}
                  onClick={() => setPlacing(index)}
                >
                  {index + 1}. {product?.name ?? "상품"}
                </Button>
                {colors.length > 1 && (
                  <div className="flex flex-wrap gap-1">
                    {colors.map(({ value }) => (
                      <Button
                        key={value}
                        size="sm"
                        variant="ghost"
                        aria-label={`${product?.name} 사진 속 색 ${value}`}
                        aria-pressed={item.option === value}
                        className="aria-pressed:underline"
                        onClick={() => patchItem(index, { option: value })}
                      >
                        {value}
                      </Button>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <ProductPicker
          title={look.title || "새 룩"}
          limit={8}
          selected={items.map((item) => item.productId)}
          onToggle={(product, checked) => {
            setPlacing(checked ? items.length : 0);
            onChange({
              items: checked
                ? [
                    ...items,
                    {
                      productId: product.id,
                      x: 50,
                      y: 50,
                      option: product.detail.swatches[0]?.value,
                    },
                  ]
                : items.filter((item) => item.productId !== product.id),
            });
          }}
        />
        <Button variant="outline" onClick={onRemove}>
          이 룩 삭제
        </Button>
      </div>
    </section>
  );
}

import type { ProductView, SkuView } from "./types";

/** 옵션 이름 → 고른 값. */
export type Choice = Record<string, string>;

const sellable = (sku: SkuView) => sku.active && sku.available > 0;
const matches = (sku: SkuView, choice: Choice) =>
  sku.options.every(
    ({ name, value }) => choice[name] === undefined || choice[name] === value,
  );

/** SKU 에 적힌 옵션을 이름별로 모은다. 순서는 등록한 순서다. */
export function optionGroups({ skus }: ProductView) {
  const groups = new Map<string, Set<string>>();
  for (const sku of skus)
    for (const { name, value } of sku.options)
      groups.set(name, (groups.get(name) ?? new Set()).add(value));
  return [...groups].map(([name, values]) => ({ name, values: [...values] }));
}

/** 앞에서 고른 옵션에 이 값을 더했을 때 살 수 있는지. 뒤 옵션은 보지 않아 색을 언제든 바꿀 수 있다. */
export function canChoose(
  product: ProductView,
  choice: Choice,
  name: string,
  value: string,
) {
  const names = optionGroups(product).map((group) => group.name);
  const wanted: Choice = { [name]: value };
  for (const before of names.slice(0, names.indexOf(name)))
    if (choice[before]) wanted[before] = choice[before];
  return product.skus.some((sku) => sellable(sku) && matches(sku, wanted));
}

/** 값을 고르고, 그 조합에 없는 뒤 옵션은 비운다. */
export function choose(
  product: ProductView,
  choice: Choice,
  name: string,
  value: string,
) {
  const next: Choice = { ...choice, [name]: value };
  for (const group of optionGroups(product))
    if (
      next[group.name] &&
      !canChoose(product, next, group.name, next[group.name])
    )
      delete next[group.name];
  return next;
}

export const isSoldOut = ({ skus }: ProductView) => !skus.some(sellable);

/** 모든 옵션을 골랐을 때만 SKU 하나를 돌려준다. */
export function chosenSku(product: ProductView, choice: Choice) {
  const groups = optionGroups(product);
  if (groups.some(({ name }) => !choice[name])) return undefined;
  return product.skus.find((sku) => sellable(sku) && matches(sku, choice));
}

/** 처음 상태: 고를 것이 하나뿐인 옵션과, 사진에서 입은 색(`worn`)은 미리 골라 둔다. */
export function firstChoice(product: ProductView, worn?: string): Choice {
  const choice: Choice = {};
  for (const { name, values } of optionGroups(product)) {
    const value =
      values.find((item) => item === worn) ??
      (values.length === 1 ? values[0] : undefined);
    if (value && canChoose(product, choice, name, value)) choice[name] = value;
  }
  return choice;
}

/** 고른 값에 연결한 상품 사진. 없으면 첫 사진. */
export function choiceImage({ images, detail }: ProductView, choice: Choice) {
  const url = detail.swatches.find(
    ({ value, image }) => image && Object.values(choice).includes(value),
  )?.image;
  return images.find((image) => image.url === url) ?? images[0];
}

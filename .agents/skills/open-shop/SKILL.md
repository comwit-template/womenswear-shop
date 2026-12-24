---
name: open-shop
description: Turn the sample shop into the owner's own brand. Fits the name, logo text, colors, copy, products, sizes, contact details, tab titles and share image to the brand, connects database and storage, copies the clothes, detail pages, photos, stock, looks, banners and home sections into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their brand details, asks to fit the site to their shop, connect a database or storage, edit products or looks in the admin, start selling, take real orders or logins, or asks why the admin is empty or an order was not received.
---

# Open the shop

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-shop`, and
their cart and orders stay in their own browser. This skill makes that sample the
owner's shop, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 브랜드에 맞게 바꿔 줘": fit the shop first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new products (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SHOP_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/shop-info.ts`. Note what is filled in, what is blank and what still says
   Mildweather or a placeholder. If the shop is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, missing legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), a logo and
   product photos if they have any, and the admin login ID and password (step 9). Do not
   ask again for what was given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the shop to the business.** Change every place in the table below, then open the
   home, one look sheet, `/looks`, one product, the cart and the order sheet at 1440px and 390px.
   `grep -rn "Mildweather" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   shop copied in, and the site switched to the real shop at the end. The setup message or
   a request to connect is the approval for the remaining steps, migration included: go
   on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/shop-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the shop.** Run `pnpm seed:catalog`. It uploads the photos and registers the
   categories, products with their detail pages, options and stock, looks, banners and
   home sections. It never overwrites a product the owner edited or a saved home.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SHOP_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `SHOP_NAME`, `SHOP_SHIPPING_FEE` and `SHOP_FREE_SHIPPING_THRESHOLD` from
   the owner's delivery terms, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one product, one look sheet
   and the admin product list with what you checked in step 3 (or the sample). Run
   `pnpm run validate` and `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, origins, fibre contents or discounts; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name and logo text, tagline, intro, contact, customer service hours, address, business numbers | `src/lib/shop-info.ts`. Header, footer, app name and tab titles follow it. |
| Tab titles and search descriptions | `metadata` in `src/app/(app)/(top-level)/products/page.tsx` and `looks/page.tsx` |
| Categories, products, prices, colours, sizes, measurements, detail pages | `items` and `categories` in `src/lib/sample-shop/items.ts`. Replace the sample products; do not mix them with real ones. Colour option values and `swatches` use the same words. |
| Looks | `looks` in the same file. Each look needs a photo of the owner's clothes; `x`, `y` mark the garment in percent. Without look photos, use worn product photos, or empty the list: the home then starts with categories and products. |
| Banners, home sections | `banners` (a wide photo and a 4:5 `mobileImage`) and `sections` in the same file |
| Exchange and return terms | `detailNotice` in the same file, shown under every product. Use only the owner's terms and point out anything that looks shorter than the law allows. |
| Delivery fee in the sample | `SHIPPING_FEE`, `FREE_SHIPPING_FROM` in `src/lib/sample-shop/visitor.ts`; live values are the environment settings in step 8 |
| Words such as 옷, 치수 | `src/lib/ui-text.ts`, `src/services/app/page/layout/app-tabs.ts` (bottom tab names), then `grep -rn "치수\|옷" src/services/app` |
| Colors | The `:root` block at the top of `src/app/globals.css`, `themeColor` in `src/lib/pwa/config.ts`. `--sage` is also the background of the product photos. Keep text contrast at 4.5:1 or more. |
| Logo and number typeface | `gilda` in `src/app/layout.tsx` and `--serif` |
| Photos | `public/sample/` and a 560px copy in `public/sample/thumb/` under the same name; set sizes other than 1000×1250 in `pictureSizes`. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any product is registered. |
| The shop is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SHOP_MODE` out, publish, finish step 7, then switch again. |
| The home or a product did not change on a rerun | Intended: saved homes and existing products are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live shop looks like the one just checked. Give the full admin address and say where things are:
  상품과 SKU → 수정 for photos, options, prices and 상세페이지 (실측표, 옷감, 모델 키);
  상품과 SKU → 카테고리 관리 for category names and photos; 재고 for stock; 연결 설정 →
  룩북 · 홈 배너 · 진열 for looks, banners and home sections.
- Looks: add a photo, pick the worn products, then press each garment in the photo to place it.
- Whatever is still a sample (prices, measurements, fibre contents, care, stock, business
  details) must be replaced before selling. Each detail page says so at the bottom until the
  owner clears "맨 아래 안내".
- Orders open only after payment is set up. Until then checkout says payment is being
  prepared. When asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds: an empty database shows an empty shop.
- Do not edit `src/lib/sample-shop` to change a live shop. Use the admin.
- Do not delete `src/lib/sample-shop` or `public/sample`: stories and tests use them.

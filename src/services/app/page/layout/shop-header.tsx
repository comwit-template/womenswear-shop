"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useMobile } from "@comwit/ui";
import { shopInfo } from "@/lib/shop-info";
import { storefrontText as text } from "@/lib/ui-text";
import { useHydrated } from "@/lib/use-hydrated";
import { useCart } from "@/services/app/state/cart";
import { useCatalog } from "@/services/app/state/catalog";
import { useUser } from "@/services/app/state/user";

// Non-tab desktop routes have no mobile back bar. Keep their navigation in the group.
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && !isMobile ? <StoreNavigation showMenu /> : null;
}

export function ShopHeader() {
  const { isMobile } = useMobile();
  return <StoreNavigation showMenu={!isMobile} />;
}

function useBagCount() {
  const hydrated = useHydrated();
  const me = useUser((state) => state.me.data);
  const { cart } = useCart((state) => ({
    cart: me ? state.cart.load(me.id) : state.cart,
  }));
  // 장바구니는 브라우저에만 있을 수 있어, 서버가 그린 화면을 이어받은 뒤에 센다.
  if (!hydrated) return 0;
  return cart?.data?.items.reduce((sum, line) => sum + line.quantity, 0) ?? 0;
}

function StoreNavigation({ showMenu }: { showMenu: boolean }) {
  const home = useCatalog((s) => s.home.load()).data;
  const count = useBagCount();
  return (
    <header className="shop-header" data-menu={showMenu || undefined}>
      {showMenu && (
        <nav aria-label="쇼핑 메뉴">
          <Link href="/looks">{text.looks}</Link>
          <Link href="/products">{text.allProducts}</Link>
        </nav>
      )}
      <Link href="/" className="shop-wordmark">
        {home?.name ?? shopInfo.name}
      </Link>
      <div>
        {showMenu && <Link href="/account">내 계정</Link>}
        <Link
          href="/cart"
          aria-label={count ? `장바구니 ${count}개` : "장바구니"}
        >
          {showMenu ? "장바구니" : <ShoppingBag aria-hidden="true" />}
          {count > 0 && <b>{count}</b>}
        </Link>
      </div>
    </header>
  );
}

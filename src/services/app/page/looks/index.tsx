"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { storefrontText as text } from "@/lib/ui-text";
import { Look } from "@/services/app/_components/look";
import { useLookSheet } from "@/services/app/_components/look-sheet";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { useCatalog } from "@/services/app/state/catalog";

/** 룩 전체. 홈과 같은 룩에서 같은 시트로 담는다. */
export default function Looks() {
  return (
    <AppScreen>
      <Suspense
        fallback={
          <div className="shop-loading" role="status">
            룩북을 불러오는 중…
          </div>
        }
      >
        <LookList />
      </Suspense>
    </AppScreen>
  );
}

function LookList() {
  const looks = useCatalog((state) => state.home.suspend()).data?.looks ?? [];
  const { pick, sheet } = useLookSheet();
  return (
    <main className="mw-looks">
      <h1>{text.looks}</h1>
      {looks.length === 0 && <EmptyState title={text.noLooks} />}
      <ul>
        {looks.map((look, index) => (
          <li
            key={look.image.url}
            data-wide={look.image.width > look.image.height || undefined}
          >
            <Look look={look} onPick={pick} eager={index < 2} />
          </li>
        ))}
      </ul>
      <ShopFooter />
      {sheet}
    </main>
  );
}

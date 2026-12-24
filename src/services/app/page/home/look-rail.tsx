"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@comwit/ui/icons";
import { Button } from "@/lib/components/ui/button";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";
import { Look } from "@/services/app/_components/look";
import { useLookSheet } from "@/services/app/_components/look-sheet";

const smooth = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";

/** 홈 첫 화면. 크기와 높이가 다른 룩이 옆으로 넘어간다. 마우스로는 끌어서도 넘긴다. */
export function LookRail({ looks }: { looks: StorefrontView["looks"] }) {
  const rail = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean }>(undefined);
  const { pick, sheet } = useLookSheet();

  function step(direction: number) {
    const el = rail.current;
    if (!el) return;
    const starts = [...el.children].map(
      (item) =>
        (item as HTMLElement).offsetLeft -
        (el.firstElementChild as HTMLElement).offsetLeft,
    );
    const next =
      direction > 0
        ? starts.find((left) => left > el.scrollLeft + 8)
        : starts.findLast((left) => left < el.scrollLeft - 8);
    el.scrollTo({
      left: next ?? (direction > 0 ? el.scrollWidth : 0),
      behavior: smooth(),
    });
  }
  function move(event: PointerEvent) {
    const start = drag.current;
    if (!start || !rail.current) return;
    const distance = event.clientX - start.x;
    if (Math.abs(distance) > 5) start.moved = true;
    if (start.moved) rail.current.scrollLeft = start.left - distance;
  }
  const stop = () => {
    // 끌던 손을 뗄 때 따라오는 click 을 막은 뒤에 지운다.
    setTimeout(() => (drag.current = undefined));
  };

  return (
    <section className="mw-hero" aria-label={text.looks}>
      <ul
        ref={rail}
        className="mw-rail"
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button === 0)
            drag.current = {
              x: event.clientX,
              left: event.currentTarget.scrollLeft,
              moved: false,
            };
        }}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerLeave={stop}
        onClickCapture={(event) => {
          if (!drag.current?.moved) return;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        {looks.map((look, index) => (
          <li key={look.image.url}>
            <Look look={look} onPick={pick} eager={index < 4} />
          </li>
        ))}
      </ul>
      <div className="mw-hero-foot">
        <Link href="/looks">{text.allLooks}</Link>
        <span>
          <Button
            variant="plain"
            size="none"
            aria-label={text.previousLook}
            onClick={() => step(-1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="plain"
            size="none"
            aria-label={text.nextLook}
            onClick={() => step(1)}
          >
            <ChevronRightIcon />
          </Button>
        </span>
      </div>
      {sheet}
    </section>
  );
}

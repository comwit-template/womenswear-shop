"use client";
import { sampleShop } from "@/lib/shop-mode";
import type { CSSProperties } from "react";
import type { ProductView } from "@/lib/commerce";

/** 구매 정보 아래로 이어지는 상세페이지. 관리자 상품 수정의 "상세페이지"에서 고치고, 비운 칸은 나오지 않는다. */
export function Story({ detail }: { detail: ProductView["detail"] }) {
  const { scenes, facts, feel, fit, table, notice } = detail;
  const measured = table.rows.length > 0;
  if (!scenes.length && !facts.length && !feel.length && !measured && !notice)
    return null;
  return (
    <div className="shop-story">
      {scenes.map(({ image, title, text }, index) => (
        <section key={image.url + index} className="mw-scene">
          <img
            src={image.url}
            width={image.width}
            height={image.height}
            alt={title}
            loading="lazy"
          />
          {(title || text) && (
            <div>
              {title && <h2>{title}</h2>}
              {text && <p>{text}</p>}
            </div>
          )}
        </section>
      ))}
      {feel.length > 0 && (
        <section className="mw-feel">
          <h2>옷감</h2>
          <dl>
            {feel.map(({ name, low, high, level }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd
                  aria-label={`${low}에서 ${high}까지 다섯 칸 중 ${level + 1}번째`}
                >
                  <span>{low}</span>
                  <i
                    aria-hidden="true"
                    style={{ "--level": level } as CSSProperties}
                  />
                  <span>{high}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {measured && (
        <section>
          <h2>{table.title}</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {table.columns.map((name, index) => (
                    <th key={index} scope="col">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map(([name, ...values], row) => (
                  <tr key={row}>
                    <th scope="row">{name}</th>
                    {values.map((value, index) => (
                      <td key={index}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {fit && <p className="mw-fit">{fit}</p>}
        </section>
      )}
      {facts.length > 0 && (
        <section>
          <h2>상품 정보</h2>
          <dl>
            {facts.map(({ name, value }, index) => (
              <div key={index}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {notice && <p className="mw-notice">{notice}</p>}
      {sampleShop && (
        <p className="mw-notice">
          상품 정보와 가격은 예시입니다. 견본 주문은 실제로 접수하지 않으며
          결제와 배송도 없습니다.
        </p>
      )}
    </div>
  );
}

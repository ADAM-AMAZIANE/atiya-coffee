import type { ReactNode } from "react";
import { BASE } from "../lib/base";

/**
 * Editorial sub-page header: numbered kicker, oversized serif title and a
 * short lede. Pure CSS entrance — keeps pages server-renderable for metadata.
 */
export default function PageHero({
  kicker,
  title,
  em,
  sub,
  imgSrc,
  imgAlt,
  children,
}: {
  kicker: string;
  title: string;
  em?: string;
  sub?: string;
  imgSrc?: string;
  imgAlt?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className="section page-hero-inner">
        <p className="page-hero-kicker">{kicker}</p>
        <h1 className="page-hero-title">
          {title}
          {em && (
            <>
              {" "}
              <em className="petal-word">{em}</em>
            </>
          )}
        </h1>
        {sub && <p className="page-hero-sub">{sub}</p>}
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
      {imgSrc && (
        <figure className="page-hero-fig">
          <img src={imgSrc} alt={imgAlt ?? ""} decoding="async" />
        </figure>
      )}
      <span className="ghost-word" aria-hidden>
        {em ?? kicker}
      </span>
    </header>
  );
}

export { BASE };

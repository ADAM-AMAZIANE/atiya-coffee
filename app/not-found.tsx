import Link from "next/link";
import { FlowerSVG } from "../components/Preloader";

export const metadata = {
  title: "404 — Page not found",
};

export default function NotFound() {
  return (
    <section className="nf">
      <FlowerSVG className="nf-flower" />
      <p className="nf-kicker">04 — Lost your way?</p>
      <h1 className="nf-title">
        This page <em className="petal-word">went for coffee.</em>
      </h1>
      <p className="nf-sub">
        The URL you followed doesn&apos;t exist — but the café does, and it&apos;s
        open until 23:00.
      </p>
      <div className="nf-actions">
        <Link className="btn btn-primary" href="/">Back home</Link>
        <Link className="btn btn-ghost" href="/menu">See the menu</Link>
      </div>
    </section>
  );
}

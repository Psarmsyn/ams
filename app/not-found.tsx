import { Btn, HexMark } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="notfound dark" data-dark-hero>
      <div className="wrap">
        <HexMark className="why-mark" />
        <p className="mono" style={{ margin: "24px 0", color: "var(--muted-d)" }}>Error 404 · Part not found</p>
        <h1 className="h-xl">This page has been retired.</h1>
        <p className="lead" style={{ margin: "24px auto 36px", color: "var(--muted-d)" }}>
          Our new site has a different layout. The page you are looking for has probably moved.
        </p>
        <Btn href="/" variant="light">Back to the homepage</Btn>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main className="detail-hero" style={{ minHeight: "100svh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
    <span className="eyebrow">404</span>
    <h1>Page not found.</h1>
    <p className="detail-intro">The page you are looking for does not exist or has moved.</p>
    <Link className="back-link" href="/" style={{ marginTop: 28, marginBottom: 0 }}><ArrowLeft size={15} aria-hidden="true" /> Back to Home</Link>
  </main>;
}

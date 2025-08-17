import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "20px", background: "#111", color: "white" }}>
      <Link href="/" style={{ marginRight: "15px" }}>Home</Link>
      <Link href="/about" style={{ marginRight: "15px" }}>About</Link>
      <Link href="/projects" style={{ marginRight: "15px" }}>Projects</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

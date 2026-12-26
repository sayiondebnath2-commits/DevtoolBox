import Link from "next/link";
export default function NotFound() { return <section className="shell not-found"><h1>Tool not found</h1><p>That tool may have moved or does not exist yet.</p><Link className="button-primary" href="/">Explore available tools</Link></section>; }

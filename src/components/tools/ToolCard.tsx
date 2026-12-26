import Link from "next/link";
import { Binary, Braces, Clock3, Fingerprint, GitCompareArrows, KeyRound, Link2, ShieldCheck, ArrowUpRight } from "lucide-react";
import type { ToolDefinition } from "@/types/tool";

const icons = { braces: Braces, "key-round": KeyRound, binary: Binary, link: Link2, fingerprint: Fingerprint, "shield-check": ShieldCheck, clock: Clock3, "git-compare": GitCompareArrows };

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = icons[tool.icon as keyof typeof icons] || Braces;
  return <Link className="tool-card" href={`/tools/${tool.slug}`}><div className="tool-card-top"><span className="tool-icon"><Icon size={21} /></span><ArrowUpRight size={17} className="muted" /></div><h3>{tool.name}</h3><p>{tool.description}</p><span className="category-label">{tool.category}</span></Link>;
}

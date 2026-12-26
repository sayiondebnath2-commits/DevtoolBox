import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { tools, getTool } from "@/lib/tools";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  return tool ? { title: tool.name, description: tool.description } : {};
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  return <section className="tool-page shell">
    <div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/><span>{tool.category}</span><ChevronRight size={14}/><strong>{tool.name}</strong></div>
    <div className="tool-page-heading"><span className="eyebrow">{tool.category.toUpperCase()}</span><h1>{tool.name}</h1><p>{tool.description}</p></div>
    <ToolWorkspace tool={tool}/>
    <div className="tool-back"><Link href="/">← Back to all tools</Link></div>
  </section>;
}

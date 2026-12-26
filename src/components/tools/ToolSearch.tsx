"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { tools } from "@/lib/tools";
import { ToolCard } from "./ToolCard";

export function ToolSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "JSON & Data", "Encoding", "Developer Utilities"];
  const filtered = useMemo(() => tools.filter((tool) => {
    const matchesCategory = category === "All" || tool.category === category;
    const haystack = `${tool.name} ${tool.description} ${tool.keywords.join(" ")}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase().trim());
  }), [query, category]);

  return <section id="all-tools" className="tools-section">
    <div className="section-heading"><div><span className="eyebrow">THE TOOLBOX</span><h2>Find the right tool</h2><p>Simple utilities for everyday development tasks.</p></div><span className="result-count">{filtered.length} tools</span></div>
    <div className="search-box"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tools, e.g. JSON, JWT, Base64..." aria-label="Search tools" />{query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={17} /></button>}</div>
    <div className="filter-row">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
    {filtered.length ? <div className="tool-grid">{filtered.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}</div> : <div className="empty-state">No tools match that search. Try another keyword.</div>}
  </section>;
}

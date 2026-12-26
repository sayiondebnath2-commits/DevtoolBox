import { ArrowRight, Code2, LockKeyhole, Zap } from "lucide-react";
import { ToolSearch } from "@/components/tools/ToolSearch";

export default function HomePage() {
  return <>
    <section className="hero shell">
      <div className="hero-copy"><span className="eyebrow"><span className="live-dot"/> YOUR EVERYDAY TOOLKIT</span><h1>Tools for everything.<br/><span>Built for developers.</span></h1><p>Free, fast and straightforward utilities to format, convert, decode, generate and debug — all in one place.</p><a className="button-primary hero-cta" href="#all-tools">Explore all tools <ArrowRight size={17}/></a><div className="hero-benefits"><span><Zap size={15}/> Instant results</span><span><LockKeyhole size={15}/> Browser-first privacy</span><span><Code2 size={15}/> No signup required</span></div></div>
      <div className="hero-visual"><div className="code-window"><div className="window-top"><span/><span/><span/><small>example.json</small></div><pre><span className="code-purple">{"{"}</span>{"\n"}  <span className="code-blue">"platform"</span>: <span className="code-green">"DevToolbox"</span>,{"\n"}  <span className="code-blue">"tools"</span>: <span className="code-orange">8</span>,{"\n"}  <span className="code-blue">"free"</span>: <span className="code-orange">true</span>,{"\n"}  <span className="code-blue">"data"</span>: <span className="code-green">"stays local"</span>{"\n"}<span className="code-purple">{"}"}</span></pre><div className="code-status"><span><span className="live-dot"/> Valid JSON</span><span>Formatted successfully</span></div></div><div className="floating-chip"><Zap size={15}/> Ready in milliseconds</div></div>
    </section>
    <div className="shell"><ToolSearch/></div>
    <section id="about" className="about-strip shell"><div><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Useful tools, without the friction.</h2><p>Start using the tools immediately. No account, no setup, and no unnecessary complexity.</p></div><div className="about-points"><span><LockKeyhole/> Browser-first processing</span><span><Zap/> Lightweight and fast</span><span><Code2/> Built for everyday work</span></div></section>
  </>;
}

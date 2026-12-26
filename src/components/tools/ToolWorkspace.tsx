"use client";

import { useEffect, useState } from "react";
import { addRecent, getFavorites, toggleFavorite } from "@/lib/storage";
import type { ToolDefinition } from "@/types/tool";
import { Copy, Download, Heart, RotateCcw, Sparkles } from "lucide-react";

type Props = { tool: ToolDefinition };

function safeJson(value: string) { return JSON.parse(value); }
function pretty(value: unknown) { return JSON.stringify(value, null, 2); }

export function ToolWorkspace({ tool }: Props) {
  const [input, setInput] = useState("");
  const [secondInput, setSecondInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [favorite, setFavorite] = useState(false);
  const [count, setCount] = useState(1);
  const [timestamp, setTimestamp] = useState(String(Math.floor(Date.now() / 1000)));
  const [timestampResult, setTimestampResult] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setFavorite(getFavorites().includes(tool.slug));
    addRecent(tool.slug);
  }, [tool.slug]);

  const fail = (message: string) => { setError(message); setOutput(""); };
  const run = async () => {
    setError("");
    setOutput("");
    try {
      switch (tool.slug) {
        case "json-formatter": {
          const parsed = safeJson(input);
          setOutput(mode === "minify" ? JSON.stringify(parsed) : pretty(parsed));
          break;
        }
        case "jwt-decoder": {
          const parts = input.trim().split(".");
          if (parts.length !== 3) throw new Error("A JWT should contain three dot-separated parts.");
          const decode = (part: string) => {
            const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
            const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
            return JSON.parse(decodeURIComponent(Array.from(atob(padded)).map(c => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join("")));
          };
          setOutput(`HEADER\n${pretty(decode(parts[0]))}\n\nPAYLOAD\n${pretty(decode(parts[1]))}\n\nNOTE\nDecoded only. Signature and claims have not been verified.`);
          break;
        }
        case "base64": {
          if (mode === "format") {
            const bytes = new TextEncoder().encode(input);
            let binary = "";
            bytes.forEach(byte => binary += String.fromCharCode(byte));
            setOutput(btoa(binary));
          } else {
            const binary = atob(input.trim());
            const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
            setOutput(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
          }
          break;
        }
        case "url-encoder":
          setOutput(mode === "format" ? encodeURIComponent(input) : decodeURIComponent(input.trim()));
          break;
        case "uuid-generator": {
          const amount = Math.max(1, Math.min(100, count));
          setOutput(Array.from({ length: amount }, () => crypto.randomUUID()).join("\n"));
          break;
        }
        case "hash-generator": {
          if (!globalThis.crypto?.subtle) throw new Error("Web Crypto is unavailable. Use HTTPS or localhost.");
          const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
          setOutput(Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join(""));
          break;
        }
        case "timestamp": {
          const value = Number(timestamp);
          if (!Number.isFinite(value)) throw new Error("Enter a valid Unix timestamp.");
          const date = new Date(Math.abs(value) < 1e12 ? value * 1000 : value);
          if (Number.isNaN(date.getTime())) throw new Error("Timestamp is outside the supported date range.");
          setTimestampResult(`${date.toISOString()}\nLocal: ${date.toString()}\nMilliseconds: ${date.getTime()}`);
          break;
        }
        case "json-diff": {
          const left = safeJson(input);
          const right = safeJson(secondInput);
          const keys = new Set([...Object.keys(left ?? {}), ...Object.keys(right ?? {})]);
          const differences = Array.from(keys).filter(key => JSON.stringify(left?.[key]) !== JSON.stringify(right?.[key]));
          setOutput(differences.length ? differences.map(key => `${key}\n  Left:  ${JSON.stringify(left?.[key]) ?? "(missing)"}\n  Right: ${JSON.stringify(right?.[key]) ?? "(missing)"}`).join("\n\n") : "No top-level differences found.");
          break;
        }
      }
    } catch (e) {
      fail(e instanceof Error ? e.message : "Something went wrong. Check your input.");
    }
  };

  const copy = async () => {
    const value = tool.slug === "timestamp" ? timestampResult : output;
    if (!value) return;
    await navigator.clipboard.writeText(value);
  };
  const download = () => {
    const value = tool.slug === "timestamp" ? timestampResult : output;
    if (!value) return;
    const blob = new Blob([value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = `${tool.slug}-result.txt`; anchor.click();
    URL.revokeObjectURL(url);
  };
  const reset = () => { setInput(""); setSecondInput(""); setOutput(""); setError(""); setTimestampResult(""); };

  if (!mounted) return <div className="workspace-loading">Preparing tool…</div>;

  return <div className="workspace">
    <div className="workspace-toolbar"><span className="privacy-note"><Sparkles size={15} /> Runs locally in your browser</span><button className={`favorite-button ${favorite ? "selected" : ""}`} onClick={() => setFavorite(toggleFavorite(tool.slug).includes(tool.slug))}><Heart size={16} fill={favorite ? "currentColor" : "none"} /> {favorite ? "Saved" : "Add favorite"}</button></div>
    {tool.slug === "json-diff" ? <>
      <div className="editor-grid"><label className="field-label">Original JSON<textarea className="code-input" value={input} onChange={e => setInput(e.target.value)} placeholder={'{\n  "name": "Example"\n}'} /></label><label className="field-label">Modified JSON<textarea className="code-input" value={secondInput} onChange={e => setSecondInput(e.target.value)} placeholder={'{\n  "name": "Updated example"\n}'} /></label></div>
      <div className="action-row"><button className="button-primary" onClick={run}>Compare JSON</button><button className="button-secondary" onClick={reset}><RotateCcw size={15}/> Reset</button></div>
      {output && <ResultPanel value={output} onCopy={copy} onDownload={download}/>}
    </> : tool.slug === "timestamp" ? <>
      <label className="field-label">Unix timestamp (seconds or milliseconds)<input className="text-input" value={timestamp} onChange={e => setTimestamp(e.target.value)} /></label>
      <div className="action-row"><button className="button-primary" onClick={run}>Convert timestamp</button><button className="button-secondary" onClick={() => setTimestamp(String(Math.floor(Date.now() / 1000)))}>Use current time</button></div>
      {timestampResult && <ResultPanel value={timestampResult} onCopy={copy} onDownload={download}/>}
    </> : tool.slug === "uuid-generator" ? <>
      <label className="field-label">Number of UUIDs<input className="text-input short-input" type="number" min="1" max="100" value={count} onChange={e => setCount(Number(e.target.value))}/></label>
      <div className="action-row"><button className="button-primary" onClick={run}>Generate UUIDs</button><button className="button-secondary" onClick={reset}><RotateCcw size={15}/> Reset</button></div>
      {output && <ResultPanel value={output} onCopy={copy} onDownload={download}/>}
    </> : <>
      {["json-formatter", "base64", "url-encoder"].includes(tool.slug) && <div className="mode-row"><button className={mode === "format" ? "mode-active" : ""} onClick={() => setMode("format")}>{tool.slug === "json-formatter" ? "Format" : "Encode"}</button><button className={mode === "minify" ? "mode-active" : ""} onClick={() => setMode("minify")}>{tool.slug === "json-formatter" ? "Minify" : "Decode"}</button></div>}
      <label className="field-label">Input<textarea className="code-input" value={input} onChange={e => setInput(e.target.value)} placeholder={tool.slug === "jwt-decoder" ? "Paste your JWT here…" : tool.slug === "json-formatter" ? '{\n  "hello": "world"\n}' : "Enter your text here…"}/></label>
      <div className="action-row"><button className="button-primary" onClick={run}>{tool.slug === "json-formatter" ? (mode === "format" ? "Format JSON" : "Minify JSON") : tool.slug === "jwt-decoder" ? "Decode JWT" : tool.slug === "hash-generator" ? "Generate SHA-256" : mode === "format" ? "Encode" : "Decode"}</button><button className="button-secondary" onClick={reset}><RotateCcw size={15}/> Reset</button></div>
      {output && <ResultPanel value={output} onCopy={copy} onDownload={download}/>}
    </>}
    {error && <div className="error-message" role="alert">{error}</div>}
    {tool.slug === "jwt-decoder" && <p className="security-warning">Security note: decoding is not verification. Do not trust a token's contents until its signature and claims have been validated by the appropriate server-side logic.</p>}
    {tool.slug === "json-diff" && <p className="helper-note">This MVP compares top-level object keys. Nested structural diffing will be added in a later iteration.</p>}
  </div>;
}

function ResultPanel({ value, onCopy, onDownload }: { value: string; onCopy: () => void; onDownload: () => void }) {
  return <section className="result-panel"><div className="result-heading"><strong>Result</strong><div><button className="small-action" onClick={onCopy}><Copy size={14}/> Copy</button><button className="small-action" onClick={onDownload}><Download size={14}/> Download</button></div></div><pre>{value}</pre></section>;
}

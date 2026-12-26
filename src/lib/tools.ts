import type { ToolDefinition } from "@/types/tool";

export const tools: ToolDefinition[] = [
  { slug: "json-formatter", name: "JSON Formatter", description: "Format, validate and minify JSON.", category: "JSON & Data", keywords: ["json", "beautify", "minify", "validator"], icon: "braces" },
  { slug: "jwt-decoder", name: "JWT Decoder", description: "Decode a JWT and inspect its header and payload.", category: "Encoding", keywords: ["jwt", "token", "decode", "web token"], icon: "key-round" },
  { slug: "base64", name: "Base64 Encoder / Decoder", description: "Encode text to Base64 or decode Base64 to text.", category: "Encoding", keywords: ["base64", "encode", "decode"], icon: "binary" },
  { slug: "url-encoder", name: "URL Encoder / Decoder", description: "Safely encode or decode URL components.", category: "Encoding", keywords: ["url", "uri", "percent encoding"], icon: "link" },
  { slug: "uuid-generator", name: "UUID Generator", description: "Generate random UUID v4 identifiers.", category: "Developer Utilities", keywords: ["uuid", "guid", "identifier"], icon: "fingerprint" },
  { slug: "hash-generator", name: "SHA-256 Hash Generator", description: "Generate a SHA-256 digest from text.", category: "Developer Utilities", keywords: ["hash", "sha256", "cryptography"], icon: "shield-check" },
  { slug: "timestamp", name: "Unix Timestamp Converter", description: "Convert Unix seconds or milliseconds to dates.", category: "Developer Utilities", keywords: ["unix", "timestamp", "epoch", "date"], icon: "clock" },
  { slug: "json-diff", name: "JSON Diff Checker", description: "Compare two JSON objects by top-level keys.", category: "JSON & Data", keywords: ["json", "diff", "compare"], icon: "git-compare" }
];

export const getTool = (slug: string) => tools.find((tool) => tool.slug === slug);

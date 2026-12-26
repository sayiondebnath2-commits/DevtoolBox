export type ToolCategory = "JSON & Data" | "Encoding" | "Developer Utilities";

export type ToolDefinition = {
  slug: string;
  name: string;
  description: string;
  category: ToolCategory;
  keywords: string[];
  icon: string;
};

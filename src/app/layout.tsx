import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DevToolbox – Free Online Developer Tools", template: "%s | DevToolbox" },
  description: "Fast, free online developer tools for formatting, encoding, decoding and generating data. Most tools run locally in your browser."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><Header/><main>{children}</main><Footer/></ThemeProvider></body></html>;
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rushitha Konchada — Developer & Curious Mind",
  description: "The portfolio of Rushitha Konchada: a computer science student building at the intersection of AI, software, and creative ideas.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

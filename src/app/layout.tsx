import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kalpesh Surve — AI & ML Builder",
  description:
    "Developer portfolio of Kalpesh Surve (kal51411), B.Sc. Artificial Intelligence student at SIES College of Commerce and Economics, Mumbai. Building RAG pipelines, multi-agent quant systems, and full-stack AI applications.",
  keywords: [
    "Kalpesh Surve",
    "kal51411",
    "AI Engineer",
    "Machine Learning",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Next.js",
    "Mumbai",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

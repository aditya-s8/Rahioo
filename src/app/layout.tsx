import { Providers } from "@/components/providers";
import "@/app/globals.css";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Raahioo - Smart AI Trip Planner",
  description: "Premium AI-powered travel planning experience."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${inter.variable} ${jakarta.variable} min-h-screen bg-surface text-text`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

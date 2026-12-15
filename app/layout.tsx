import type { Metadata } from "next";
import { Merriweather, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

// UI + body face (landing page)
const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

// Brand display/heading face (style guide headings + logo "S")
const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Solemi",
  description: "We help rewire your company to grow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} ${merriweather.variable} h-full scroll-pt-header-bar antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

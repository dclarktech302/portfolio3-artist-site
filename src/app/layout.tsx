import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nova Eclipse — Artist Portfolio",
  description:
    "Official website of Nova Eclipse — multi-genre artist blending neo-soul, electronic, and jazz-fusion. Stream music, explore visuals, and book for events.",
  keywords: ["Nova Eclipse", "artist", "musician", "neo-soul", "electronic", "jazz", "booking", "portfolio"],
  openGraph: {
    title: "Nova Eclipse — Artist Portfolio",
    description: "Multi-genre artist crafting sonic universes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

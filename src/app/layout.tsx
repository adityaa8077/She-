import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "She Didn't Wait for the World — She Built Her Own",
  description: "A cinematic journey celebrating resilience, leadership, and the path from IIPS to IIM. A story of courage, determination, and self-belief.",
  keywords: "inspiration, leadership, IIM, success story, resilience, achievement",
  authors: [{ name: "Designed with Admiration" }],
  openGraph: {
    title: "She Didn't Wait for the World — She Built Her Own",
    description: "A cinematic tribute to an extraordinary journey",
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
      <body className={`${inter.variable} ${playfair.variable} ${cormorant.variable} font-inter antialiased bg-deepBlack text-softIvory`}>
        {children}
      </body>
    </html>
  );
}

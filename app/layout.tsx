import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Watermark } from "@/components/Watermark";
import resumeData from "@/data/resume.json";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${resumeData.name} · ${resumeData.headline}`,
  description: resumeData.summary.slice(0, 155),
  openGraph: {
    title: `${resumeData.name} · ${resumeData.headline}`,
    description: resumeData.summary.slice(0, 155),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${resumeData.name} · ${resumeData.headline}`,
    description: resumeData.summary.slice(0, 155),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2]">
        {children}
        <Watermark />
      </body>
    </html>
  );
}

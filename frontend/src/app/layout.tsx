import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOONIX AI — Autonomous Penetration Testing & Cyber Defence",
  description:
    "When the digital world goes dark, MOONIX AI shines. Autonomous penetration testing platform with real-time Red Team vs Blue Team cyber battle arena.",
  keywords: [
    "penetration testing",
    "cybersecurity",
    "red team",
    "blue team",
    "AI security",
    "vulnerability scanner",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-space text-moon-silver font-sans">
        {children}
      </body>
    </html>
  );
}

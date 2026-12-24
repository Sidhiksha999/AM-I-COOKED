import type { Metadata } from "next";
import { Archivo_Black, Caveat, DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "am i cooked? — Gen-Z Reality Check",
  description:
    "Tell us what happened. We'll decide your fate with zero sugarcoating.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${dmSans.variable} ${spaceGrotesk.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen paper-grain text-[#211D19] antialiased selection:bg-[#F6D34A] selection:text-[#211D19]">
        {children}
      </body>
    </html>
  );
}

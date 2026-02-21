import type { Metadata } from "next";
import { Oxanium, Rajdhani } from "next/font/google";
import "./globals.css";

const oxanium = Oxanium({
  variable: "--font-ui",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-display",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lucky Draw Screen",
  description: "Casino lucky draw display",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${oxanium.variable} ${rajdhani.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

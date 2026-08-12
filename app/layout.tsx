import type { Metadata } from "next";
import "./globals.css";

import { Poppins, JetBrains_Mono } from "next/font/google";

import AnimatedCursor from "@/components/AnimatedCursor";
import CurtainWrapper from "@/components/CurtainWrapper";
import WhatsAppButton from "@/components/ResumeButton";

const mainFont = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-main",
});

const codeFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
});

export const metadata: Metadata = {
  title: "Dhaval Parmar | Graphic Designer",
  description:
    "Portfolio of Dhaval Parmar, a Graphic Designer specializing in logo design, brand identity, social media design, visual content and creative direction.",
  keywords: [
    "Dhaval Parmar",
    "Graphic Designer",
    "Logo Designer",
    "Brand Identity",
    "Adobe Illustrator",
    "Adobe Photoshop",
    "Adobe InDesign",
    "Figma",
    "Canva",
    "Social Media Design",
    "Ahmedabad Graphic Designer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
        <head>
        <link
          rel="icon"
          type="image/png"
          href="/profile/favicon.png"
        />
      </head>

      <body
        className={`${mainFont.variable} ${codeFont.variable} antialiased bg-black text-white`}
      >
        {/* Cursor */}
        <AnimatedCursor />

        {/* Page content */}
        <CurtainWrapper>{children}</CurtainWrapper>

        {/* WhatsApp / Resume Button */}
        <WhatsAppButton />
      </body>
    </html>
  );
}

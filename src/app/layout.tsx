import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

import FilmGrain from "@/components/FilmGrain";
import Marginalia from "@/components/Marginalia";
import PixelFloaters from "@/components/ui/PixelFloaters";
import ScrollStarWrapper from "@/components/ui/ScrollStarWrapper";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Johanes Darren Yehuda — Engineering & Multimedia Specialist",
  description:
    "Versatile professional blending laboratory analysis, digital product architecture, and fast-paced operational workflows. Portfolio of Johanes Darren Yehuda.",
  keywords: [
    "Johanes Darren Yehuda",
    "portfolio",
    "engineering",
    "multimedia",
    "specialist",
    "developer",
  ],
  authors: [{ name: "Johanes Darren Yehuda" }],
  openGraph: {
    title: "Johanes Darren Yehuda — Engineering & Multimedia Specialist",
    description:
      "Versatile professional blending laboratory analysis, digital product architecture, and fast-paced operational workflows.",
    type: "website",
  },
  icons: {
    icon: "/7.svg",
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
      className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen relative">

        <FilmGrain />
        <Marginalia />
        <PixelFloaters />
        <ScrollStarWrapper />
        <main>{children}</main>
      </body>
    </html>
  );
}

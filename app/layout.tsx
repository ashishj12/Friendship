import type { Metadata } from "next";
import { Cinzel, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Happy Friendship Day ❤️",
  description: "A cinematic journey celebrating the most beautiful friendship.",
  openGraph: {
    title: "Happy Friendship Day ❤️",
    description: "A cinematic journey celebrating the most beautiful friendship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${playfair.variable} ${poppins.variable}`}>
      <body className="bg-deep text-white antialiased">{children}</body>
    </html>
  );
}

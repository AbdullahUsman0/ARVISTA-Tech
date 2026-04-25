import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARVista Technologies — AR Menu Experience for Restaurants",
  description:
    "Transform your restaurant menu into an immersive augmented reality experience. ARVista lets diners visualize dishes in 3D before ordering — boosting satisfaction and revenue.",
  keywords: [
    "AR menu",
    "augmented reality restaurant",
    "3D food visualization",
    "QR menu",
    "WebAR",
    "restaurant technology",
  ],
  openGraph: {
    title: "ARVista Technologies — Your Menu. In Augmented Reality.",
    description:
      "Transform your restaurant menu into an immersive augmented reality experience.",
    type: "website",
    url: "https://arvista.tech",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARVista Technologies",
    description:
      "Transform your restaurant menu into an immersive AR experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

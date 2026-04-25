import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Demo — ARVista Technologies",
  description: "Book a personalized demo of ARVista's augmented reality menu platform. See how AR can transform your restaurant experience.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}

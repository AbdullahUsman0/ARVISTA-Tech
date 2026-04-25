import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — ARVista Technologies",
  description: "Get in touch with ARVista Technologies. We'd love to hear about your restaurant and how we can help with AR menus.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}

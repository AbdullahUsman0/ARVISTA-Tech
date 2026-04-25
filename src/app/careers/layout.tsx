import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers — ARVista Technologies",
  description: "Join our team and help build the future of augmented reality dining experiences. View open positions and apply today.",
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}

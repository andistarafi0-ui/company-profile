import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami | CV Alfitara Jaya",
  description: "Pelajari lebih lanjut tentang CV Alfitara Jaya, visi, misi, dan nilai-nilai kami dalam melayani industri kelapa sawit",
  openGraph: {
    title: "Tentang Kami | CV Alfitara Jaya",
    description: "Pelajari lebih lanjut tentang CV Alfitara Jaya, visi, misi, dan nilai-nilai kami",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

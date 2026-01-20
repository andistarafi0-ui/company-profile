import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami | CV Alfitara Jaya",
  description: "Hubungi kami untuk informasi lebih lanjut atau pertanyaan tentang layanan pemadam kebakaran dan service mesin kami",
  openGraph: {
    title: "Hubungi Kami | CV Alfitara Jaya",
    description: "Hubungi kami untuk informasi lebih lanjut tentang layanan kami",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Kami | CV Alfitara Jaya",
  description: "Jelajahi layanan profesional pengisian tabung pemadam kebakaran dan service mesin untuk pabrik kelapa sawit",
  openGraph: {
    title: "Layanan Kami | CV Alfitara Jaya",
    description: "Jelajahi layanan profesional yang kami tawarkan untuk keselamatan dan efisiensi pabrik Anda",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

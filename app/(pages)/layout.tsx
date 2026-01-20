import { Metadata } from "next";

export const metadata: Metadata = {
  robots: "index, follow",
};

export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

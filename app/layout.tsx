import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CV Alfitara Jaya | Pemadam Kebakaran & Service Mesin",
  description: "Layanan profesional pengisian tabung pemadam kebakaran dan service mesin untuk industri kelapa sawit",
  keywords: "pemadam kebakaran, tabung pemadam, service mesin, kelapa sawit, K3",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://company.com",
    title: "CV Alfitara Jaya",
    description: "Layanan profesional pengisian tabung pemadam kebakaran dan service mesin untuk industri kelapa sawit",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}

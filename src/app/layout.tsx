import type { Metadata } from "next";
import "./globals.css";
import { ilaLogo, ilaSans, inter } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "ILA – System Migration",
  description: "Important system migration at ILA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ilaLogo.variable} ${ilaSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}

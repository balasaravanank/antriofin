import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antriofin — Connected financial awareness",
  description:
    "Antriofin shows where your money goes, catches spending you would not have noticed, and gives you a moment to think before the next one.",
  icons: { icon: "/assets/antriofin-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#225b3f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Argos Docs | File Integrity & Security",
  description: "Minimalist documentation landing page.",
  icons: {
    icon: [
      { url: '/icon.png' },
      { url: '/icon.png', sizes: '32x32' },
      { url: '/icon.png', sizes: '16x16' },
    ],
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

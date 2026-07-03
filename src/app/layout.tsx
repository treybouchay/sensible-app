import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sensible",
  description: "Calorie tracking that listens. No typing. No scanning. Just talk.",
  themeColor: "#0f0b1a",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Sensible",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full overflow-x-hidden" style={{ margin: 0, background: "#0f0b1a", color: "#ffffff" }}>
        {children}
      </body>
    </html>
  );
}

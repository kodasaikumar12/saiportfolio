import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K. Sai Kumar | Portfolio",
  description: "MCA Student & Aspiring Software Developer Portfolio",
  openGraph: {
    title: "K. Sai Kumar | Portfolio",
    description: "MCA Student & Aspiring Software Developer Portfolio",
    url: "https://kaikumar-portfolio.vercel.app",
    siteName: "K. Sai Kumar Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased overflow-x-hidden">
        <div className="noise-bg" />
        {children}
      </body>
    </html>
  );
}

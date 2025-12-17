import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "East Turkestan Cultural Heritage Documentation | UTJD",
  description: "Interactive map documenting the systematic destruction of Uyghur cultural heritage sites across East Turkestan (2013-2025). 32 verified sites including mosques, cemeteries, and shrines.",
  keywords: ["Uyghur", "East Turkestan", "Xinjiang", "cultural heritage", "mosques", "human rights", "UTJD"],
  authors: [{ name: "Uyghur Transitional Justice Database" }],
  openGraph: {
    title: "East Turkestan Cultural Heritage Documentation",
    description: "Interactive map showing the destruction of 16,000+ mosques and cultural sites in East Turkestan",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "East Turkestan Cultural Heritage Map",
    description: "Document the systematic destruction of Uyghur cultural heritage",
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

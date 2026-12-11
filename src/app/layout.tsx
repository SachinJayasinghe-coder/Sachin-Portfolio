import Navbar from "@/components/layout/Navbar";

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sachin Jayasinghe | Aspiring Data Engineer",
    template: "%s | Sachin Jayasinghe",
  },

  description:
    "Explore the portfolio of Sachin Jayasinghe, an Aspiring Data Engineer and Business Information Systems undergraduate passionate about data, technology, and building meaningful solutions.",

  keywords: [
    "Sachin Jayasinghe",
    "Aspiring Data Engineer",
    "Data Engineering",
    "Business Information Systems",
    "University of Sri Jayewardenepura",
    "Software Development",
    "Portfolio",
  ],

  authors: [
    {
      name: "Sachin Jayasinghe",
    },
  ],

  creator: "Sachin Jayasinghe",

  openGraph: {
    title: "Sachin Jayasinghe | Aspiring Data Engineer",
    description:
      "Discover my projects, technical skills, achievements, and journey in technology.",
    type: "website",
    locale: "en_US",
    siteName: "Sachin Jayasinghe Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sachin Jayasinghe | Aspiring Data Engineer",
    description:
      "Explore my portfolio, projects, and journey in technology.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080b16",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shahid-portfolio-topaz.vercel.app"),
  title: "Shaik Mohammed Shahid | Software Developer",
  description:
    "Personal portfolio of Shaik Mohammed Shahid — B.Tech CSE student, software developer, DSA problem solver, and hackathon builder.",
  keywords: [
    "Shaik Mohammed Shahid",
    "Shahid",
    "Software Developer",
    "Computer Science",
    "Portfolio",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Java",
    "Python",
    "Smart India Hackathon",
    "CMR College Of Engineering And Technology",
  ],
  authors: [{ name: "Shaik Mohammed Shahid" }],
  creator: "Shaik Mohammed Shahid",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shahid-portfolio-topaz.vercel.app",
    title: "Shaik Mohammed Shahid | Software Developer",
    description:
      "Personal portfolio of Shaik Mohammed Shahid — B.Tech CSE student, software developer, DSA problem solver, and hackathon builder.",
    siteName: "Shahid Portfolio",
    images: [
      {
        url: "/images/projects/project-evalq.svg",
        width: 1200,
        height: 630,
        alt: "Shaik Mohammed Shahid - Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaik Mohammed Shahid | Software Developer",
    description:
      "Personal portfolio of Shaik Mohammed Shahid — B.Tech CSE student, software developer, DSA problem solver, and hackathon builder.",
    images: ["/images/projects/project-evalq.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07080e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#07080e] text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}

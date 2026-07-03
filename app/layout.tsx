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
  title: "Frawdit — Check before you trust. Report before others get scammed.",
  description:
    "A community platform for reporting and discovering scams — job scams, UPI fraud, fake investment schemes, and more. Search before you trust, report before others get caught.",
  keywords: [
    "scam reporting",
    "fraud reporting",
    "UPI fraud",
    "job scam",
    "phishing",
    "scam community",
    "report scam India",
  ],
  openGraph: {
    title: "Frawdit — Check before you trust",
    description:
      "A community platform for reporting and discovering scams. Search before you trust, report before others get caught.",
    type: "website",
    siteName: "Frawdit",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

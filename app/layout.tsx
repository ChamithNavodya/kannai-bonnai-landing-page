import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kannai Bonnai",
    template: "%s | Kannai Bonnai",
  },
  description: "Energetic, colorful, and creative content that brings a smile to your face. Join the adventure!",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kannaibonnai.com",
    siteName: "Kannai Bonnai",
    title: "Kannai Bonnai",
    description: "Energetic, colorful, and creative content that brings a smile to your face.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kannai Bonnai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kannai Bonnai",
    description: "Energetic, colorful, and creative content.",
    creator: "@KannaiBonnai",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <Providers
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

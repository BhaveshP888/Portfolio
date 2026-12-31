import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionConfig } from "motion/react";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-var",
});

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body-var",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono-var",
});

export const viewport: Viewport = {
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  title: "Bhavesh Patil — Full-Stack Developer",
  description:
    "Full-stack developer building web applications with React, Next.js, TypeScript, and Node.js. View projects and get in touch.",
  openGraph: {
    title: "Bhavesh Patil — Full-Stack Developer",
    description:
      "Full-stack developer building web applications with React, Next.js, TypeScript, and Node.js.",
    url: "https://github.com/BhaveshP888",
    siteName: "Bhavesh Patil Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavesh Patil — Full-Stack Developer",
    description:
      "Full-stack developer building web applications with React, Next.js, TypeScript, and Node.js.",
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
      className={`${bricolage.variable} ${geist.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-text antialiased min-h-[100dvh] transition-colors duration-200">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}

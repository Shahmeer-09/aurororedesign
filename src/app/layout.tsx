import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./home.css";
import { SiteFooter } from "./_components/site-chrome";

const openSans = localFont({
  src: [
    { path: "./fonts/open-sans.woff2", weight: "300 800" },
    {
      path: "./fonts/open-sans-italic.woff2",
      weight: "300 800",
      style: "italic",
    },
  ],
  variable: "--font-open-sans",
});

const adamina = localFont({
  src: "./fonts/adamina.woff2",
  variable: "--font-adamina",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Aurora Luna Star",
  description:
    "Explore Starseed Akashic Readings, sound activations, and guided meditation with Aurora Luna Star.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${adamina.variable} motion-safe:scroll-smooth`}
    >
      <body
        id="top"
        className="bg-background font-sans text-foreground antialiased"
      >
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/theme";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
export const metadata: Metadata = {
  title: { default: "GIFFIN | Project Tracker", template: "%s | GIFFIN" },
  description:
    "A focused workspace for GIFFIN project contracts and references.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow">
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}

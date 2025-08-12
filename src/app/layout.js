import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Chili Predictor",
  description: "Predict prices and trade chili across Sri Lanka.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b shadow-[0_1px_0_0_rgba(0,0,0,0.04)]">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
            <Link
              className="text-lg font-semibold tracking-tight"
              href="/"
            >
              Chili Predictor
            </Link>
            <nav className="ml-auto hidden md:flex items-center gap-6 text-sm">
              <Link
                className="hover:text-black/70"
                href="/sales"
              >
                Listings
              </Link>
              <Link
                className="hover:text-black/70"
                href="/docs"
              >
                API
              </Link>
              <Link
                className="rounded-md px-3 py-1.5 bg-black text-white hover:bg-black/90"
                href="/sell"
              >
                Post a Sale
              </Link>
            </nav>
            <div className="md:hidden ml-auto">
              <Link
                className="rounded-md px-3 py-1.5 bg-black text-white"
                href="/sell"
              >
                Sell
              </Link>
            </div>
          </div>
        </header>
        {children}
        <footer className="mt-16 border-t bg-white">
          <div className="max-w-7xl mx-auto p-4 text-xs text-gray-600">
            © {new Date().getFullYear()} Chili Predictor
          </div>
        </footer>
      </body>
    </html>
  );
}

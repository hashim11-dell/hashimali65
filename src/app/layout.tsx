import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Rescue Office",
  description: "Rescue Office Services",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-red-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🚨 Rescue Office</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white p-4 text-center">
          &copy; {new Date().getFullYear()} Rescue Office. All rights reserved.
        </footer>
      </body>
    </html>
  );
}

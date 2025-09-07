import "./globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            NextBlog 📝
          </Link>
          <div className="space-x-6">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/create" className="hover:text-blue-600">Create Post</Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="max-w-3xl mx-auto mt-8 px-4">{children}</main>
      </body>
    </html>
  );
}

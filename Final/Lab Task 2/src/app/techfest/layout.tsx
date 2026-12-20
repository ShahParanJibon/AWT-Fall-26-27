
import Link from "next/link";
import type { ReactNode } from "react";

export default function TechFestLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">

        {/* Logo */}
        <Link href="/techfest" className="text-xl font-bold">
          AIUB Tech Fest 2026
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6">

          <Link
            href="/techfest"
            className="hover:text-sky-400"
          >
            Home
          </Link>

          <Link
            href="/techfest/events"
            className="hover:text-sky-400"
          >
            Events
          </Link>

          <Link
            href="/techfest/register"
            className="hover:text-sky-400"
          >
            Register
          </Link>

        </div>
      </nav>

      {/* Page Content */}
      {children}

      {/* Footer */}
      <footer className="bg-slate-900 py-5 text-center text-sm text-white">
        © 2026 AIUB Tech Fest. All rights reserved.
      </footer>

    </div>
  );
}

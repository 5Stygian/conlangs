import Link from "next/link";
import type { Metadata } from "next";

import "./styles/globals.css";

export const metadata: Metadata = {
  title: "Conlangs",
  description: "conlangs",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <nav id="topbar">
          <Link href="/" id="to-home">
            <span>Conlangs</span>
          </Link>
        </nav>
        {children}
      </body>
    </html>
  );
}

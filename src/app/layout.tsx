import Link from "next/link";
import Content from "./components/content/content";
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
        <Content>
          {children}
        </Content>
      </body>
    </html>
  );
}

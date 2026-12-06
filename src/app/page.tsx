import Link from "next/link";
import Content from "./components/content/content";
import { conlangNames } from "./globals";

export default function Page() {
  return (
    <Content>
      <Link href="/papers/cl1">
        <h1>{conlangNames.cl1}</h1>
      </Link>
    </Content>
  );
}
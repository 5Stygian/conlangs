import Link from "next/link";
import { conlangNames } from "./globals";

export default function Page() {
  return (
    <Link href="/papers/cl1">
      <h1>{conlangNames.cl1}</h1>
    </Link>
  );
}

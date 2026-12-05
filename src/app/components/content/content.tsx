import Link from "next/link";

export interface ContentProps {
  children?: React.ReactNode;
}

export default function Content(props: ContentProps) {
  return (
    <main>
      <nav id="topbar">
        <Link href="/" id="toHome">
          <h1>Conlangs</h1>
        </Link>
      </nav>
      <div id="content">
        {props.children}
      </div>
    </main>
  );
}
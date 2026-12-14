import Link from "next/link";

export interface ContentProps {
  children?: React.ReactNode;
}

export default function Content(props: ContentProps) {
  return (
    <>
      <main id="content">
        {props.children}
      </main>
      <span id="license">
        Unless otherwise stated, the contents of this page are licensed 
        under the{"  "}
        <Link 
          href="https://creativecommons.org/licenses/by/4.0/legalcode"
          target="_blank"
        >
          CC-BY-4.0 International
        </Link>
        {" "}license.
      </span>
    </>
  );
}

export interface ContentProps {
  children?: React.ReactNode;
}

export default function Content(props: ContentProps) {
  return (
    <main id="content">
      {props.children}
    </main>
  );
}
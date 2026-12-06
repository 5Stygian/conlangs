export type HeaderLevel = 1 | 2 | 3 | 4 | 5 | 6;

export default function HeaderOfLevel(level: HeaderLevel, content: React.ReactNode) {
  let out: React.ReactNode;

  switch (level) {
    case 1:
      out = <h1>{content}</h1>;
      break;
    case 2:
      out = <h2>{content}</h2>;
      break;
    case 3:
      out = <h3>{content}</h3>;
      break;
    case 4:
      out = <h4>{content}</h4>;
      break;
    case 5:
      out = <h5>{content}</h5>;
      break;
    case 6:
      out = <h6>{content}</h6>;
      break;
  }

  return out;
}
import { DetailedHTMLProps, HTMLAttributes } from "react";
import { JSX } from "react/jsx-runtime";

export type HeaderLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeaderOfLevelProps {
  level: HeaderLevel;
  content?: React.ReactNode;
  properties?: DetailedHTMLProps<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement>;
}

export default function HeaderOfLevel(props: HeaderOfLevelProps) {
  let out: JSX.Element;

  switch (props.level) {
    case 1:
      out = <h1 {...props.properties}>{props.content}</h1>;
      break;
    case 2:
      out = <h2 {...props.properties}>{props.content}</h2>;
      break;
    case 3:
      out = <h3 {...props.properties}>{props.content}</h3>;
      break;
    case 4:
      out = <h4 {...props.properties}>{props.content}</h4>;
      break;
    case 5:
      out = <h5 {...props.properties}>{props.content}</h5>;
      break;
    case 6:
      out = <h6 {...props.properties}>{props.content}</h6>;
      break;
  }

  return out;
}
import CollapseButton from "./collapseButton";
import { Dispatch, SetStateAction } from "react";

export interface DuxHeaderProps {
  isCollapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  eid: string;
  title: React.ReactNode;
}

export default function DuxHeader(props: DuxHeaderProps) {
  return (
    <header className="dux-header">
      {(() => {if (props.title) return props.title})()}
      <CollapseButton
        isCollapsed={props.isCollapsed}
        setCollapsed={props.setCollapsed}
        eid={props.eid}
      />
    </header>
  );
}
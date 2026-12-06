import { Dispatch, SetStateAction } from "react";

export interface CollapseButtonProps {
  isCollapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  eid: string;
  title?: string;
}

export default function CollapseButton(props: CollapseButtonProps) {
  const title: string = props.title ? ` - ${props.title}` : "";
  const buttonText: string = props.isCollapsed ?
    `Uncollapse${title}` :
    `Collapse${title}`;

  function handleCollapse() {
    const e = document.getElementById(props.eid);
    
    if (e !== null) {
      props.isCollapsed         ?
        e.style.display = ""    :
        e.style.display = "none";
      
      props.setCollapsed((it): boolean => !it);
    }
  }

  return (
    <button onClick={handleCollapse} className="collapseButton">{buttonText}</button>
  );
}

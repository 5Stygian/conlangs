import { Dispatch, SetStateAction } from "react";

export interface CollapseButtonProps {
  isCollapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  eid: string;
}

export default function CollapseButton(props: CollapseButtonProps) {
  const buttonText: string = props.isCollapsed ?
    "Uncollapse" :
    "Collapse";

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
    <button onClick={handleCollapse} className="duxtable-collapse-button">
      {buttonText}
    </button>
  );
}

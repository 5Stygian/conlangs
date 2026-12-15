import { Dispatch, SetStateAction, useEffect } from "react";

export interface CollapseButtonProps {
  isCollapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  eid: string;
}

export default function CollapseButton(props: CollapseButtonProps) {
  const buttonText: string = props.isCollapsed ?
    "Uncollapse" :
    "Collapse";

  useEffect((): void => {
    const e = document.getElementById(props.eid);
    
    if (e !== null) {
      props.isCollapsed         ?
        e.style.display = "none":
        e.style.display = ""    ;
    }
  }, []);

  function handleCollapse(): void {
    const e = document.getElementById(props.eid);
    
    if (e !== null) {
      props.isCollapsed         ?
        e.style.display = ""    :
        e.style.display = "none";

      props.setCollapsed((it): boolean => !it);
    }
  }

  return (
    <button onClick={handleCollapse} className="dux-collapse-button">
      {buttonText}
    </button>
  );
}

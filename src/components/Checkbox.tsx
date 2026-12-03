import { memo } from "react";
import { cn } from "../lib/utils";

type CheckboxProps = {
  isCompleted: boolean;
  onClick: () => void;
}

export const Checkbox = memo(function Checkbox({isCompleted, onClick}: CheckboxProps) {
  console.log("CHECKBOX GOT RENDERED");

  return(
    <span 
      onClick={onClick}
      className={cn(
        "w-5 h-5 shrink-0 bg-white border border-border rounded-md cursor-pointer",
        isCompleted && "bg-[url(@/assets/images/icon-check.svg)] bg-no-repeat bg-center border-accent"
      )}
    />
  )
}
)

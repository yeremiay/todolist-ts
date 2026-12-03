import { memo } from "react";
import { cn } from "../lib/utils";

type CheckboxProps = {
  isCompleted: boolean;
  onChange: () => void;
}

export const Checkbox = memo(function Checkbox({isCompleted, onChange}: CheckboxProps) {
  console.log("CHECKBOX GOT RENDERED");

  return(
    <label className="flex">
      <input 
        type="checkbox" 
        onChange={onChange}
        checked={isCompleted}
        className="peer sr-only"
        />
      <span 
        className={cn(
          "w-5 h-5 shrink-0 bg-white border border-border rounded-md cursor-pointer",
          "peer-checked:bg-[url(@/assets/images/icon-check.svg)] peer-checked:bg-no-repeat peer-checked:bg-center peer-checked:border-accent",
          "peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-0"
        )}
      />
    </label>
  )
}
)

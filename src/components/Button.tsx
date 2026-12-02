import type { ComponentProps } from "react";
import { cn } from "../lib/utils";

export function Button({className, ...props}: ComponentProps<"button">) {
  console.log("BUTTON GOT RENDERED");
  
  return (
    <button
      className={cn("text-base font-medium cursor-pointer", className)}
      {...props}
    />
  );
}

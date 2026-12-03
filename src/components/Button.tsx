import { cn } from "../lib/utils";

export function Button({className, ...props}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  console.log("BUTTON GOT RENDERED");
  
  return (
    <button
      className={cn(className, "text-base font-medium cursor-pointer")}
      {...props}
    />
  );
}

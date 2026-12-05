import { cn } from "../lib/utils";

export function Button({className, ...props}: React.ButtonHTMLAttributes<HTMLButtonElement>) {  
  return (
    <button
      className={cn(className, "text-base font-medium cursor-pointer")}
      {...props}
    />
  );
}

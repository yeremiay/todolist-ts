import { memo } from "react";
import { cn } from "../../../lib/utils";

const COLOR_STYLES = {
  purple:
    "bg-linear-to-b from-stat-purple-from to-stat-purple-to text-stat-purple-fg",
  blue: "bg-linear-to-b from-stat-blue-from to-stat-blue-to text-stat-blue-fg",
  green:
    "bg-linear-to-b from-stat-green-from to-stat-green-to text-stat-green-fg",
};

type StatWidgetProps = {
  color: keyof typeof COLOR_STYLES;
  image: string;
  alt: string;
  label: string;
  value: number;
  className: string;
};

export const StatWidget = memo(function StatWidget({
  className,
  color,
  image,
  alt,
  label,
  value,
  ...props
}: StatWidgetProps) {
  console.log("StatWidget GOT RENDERED");
  return (
    <div
      className={cn(
        "p-3 flex flex-col gap-2 justify-center rounded-xl",
        COLOR_STYLES[color],
        className,
      )}
      {...props}
    >
      <img className="w-6 h-6" src={image} alt={alt} />
      <div className="flex justify-between items-end">
        <p className="text-[14px] font-semibold">{label}</p>
        <p className="text-stat font-semibold">{value}</p>
      </div>
    </div>
  );
});

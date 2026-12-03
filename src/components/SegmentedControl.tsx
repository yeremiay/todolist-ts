import type React from "react";
import { cn } from "../lib/utils";
import { memo } from "react";

type SegmentedControlProps = {
  segments: string[];
  selectedSegment: number;
  onSelectSegment: (index: number) => void;
};

export const SegmentedControl = memo(function SegmentedControl({
  segments,
  selectedSegment,
  onSelectSegment,
}: SegmentedControlProps) {
  console.log("SEGMENTEDCONTROL GOT RENDERED");
  const handleClickSegment = (event: React.MouseEvent<HTMLButtonElement>) => {
    const index = Number(event.currentTarget.dataset.index);
    onSelectSegment(index);
  };

  return (
    <div className="p-0.5 inline-flex rounded-lg bg-surface">
      {segments.map((segment, index) => {
        return (
          <button
            key={index}
            className={cn(
              "py-1.25 px-3.5 text-base font-medium text-muted cursor-pointer",
              index === selectedSegment && "rounded-md bg-white text-ink",
            )}
            onClick={handleClickSegment}
            data-index={index}
          >
            {segment}
          </button>
        );
      })}
    </div>
  );
});

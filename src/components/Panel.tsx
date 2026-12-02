import type { ReactElement } from "react";

type PanelProps = {
  header: ReactElement;
  body: ReactElement;
}

export function Panel({header, body}: PanelProps) {
  console.log("PANEL GOT RENDERED");

  return(
      <div className="rounded-2xl border border-border-subtle bg-white">
        <div className="p-2.75 border-b border-b-border-subtle">
          {header}
        </div>
        <div className={"px-2.75 pt-3 pb-2.75"}>
          {body}
        </div>
      </div>
  )
}

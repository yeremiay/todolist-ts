import type { ReactElement } from "react";

type TodoIslandProps = {
  header: ReactElement;
  body: ReactElement;
}

export function TodoIsland({header, body}: TodoIslandProps) {
  console.log("TodoIsland GOT RENDERED");
  return(
    <div className="w-150 h-165.25 border-2 border-white rounded-3xl bg-surface-input">
      <div>{header}</div>
      <div>{body}</div>
    </div>
  )
}

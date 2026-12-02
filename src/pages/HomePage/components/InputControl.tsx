import iconPen from "@/assets/images/icon-input.svg";
import iconAdd from "@/assets/images/icon-add.svg";

import { Button } from "../../../components/Button";
import { cn } from "../../../lib/utils";

type InputControlProps = {
  className: string;
  value: string;
  onChangeValue: (value: string) => void;
  onAdd: () => void;
};

export function InputControl({
  className,
  value,
  onChangeValue,
  onAdd,
}: InputControlProps) {
  console.log("InputControl GOT RENDERED");
  const handleChangeOnInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChangeValue(event.currentTarget.value);
  };

  const handleOnSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAdd();
  }

  return (
    <form className={cn("flex justify-between", className)} onSubmit={handleOnSubmitForm}>
    {/* <div className={cn("flex justify-between", className)}> */}
      <div className="py-2 pr-1 flex grow items-center gap-3">
        <img className="grow-0 w-4.5 h-4.5" alt="Icon Pen" src={iconPen} />
        <input
          className="grow bg-surface-input focus:outline-none"
          type="text"
          value={value}
          placeholder="Add a new task..."
          onChange={handleChangeOnInput}
        />
      </div>
      <Button
        type="submit"
        className={cn(
          "flex items-center justify-center py-1.5 px-2.5 grow-0 shrink-0 rounded-lg bg-surface-muted text-disabled",
          value.length > 0 && "text-white bg-ink",
        )}
        // onClick={onAdd}
      >
        <img className="mr-1.5" src={iconAdd} alt="Add Task Icon" />
        Add
      </Button>
    {/* </div> */}
    </form>
  );
}

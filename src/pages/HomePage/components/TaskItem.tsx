import { memo, useCallback, useState } from "react";
import { Button } from "../../../components/Button";
import { Checkbox } from "../../../components/Checkbox";
import { cn } from "../../../lib/utils";

import iconEdit from "@/assets/images/icon-edit.svg";
import iconSave from "@/assets/images/icon-saveEdit.svg";
import iconDelete from "@/assets/images/icon-delete.svg";
import iconCancel from "@/assets/images/icon-x.svg";

type TaskItemProps = {
  taskName: string;
  isCompleted: boolean;
  id: number;
  onChecked: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onEditTask: (id: number, s: string) => void;
};

export const TaskItem = memo(function TaskItem({
  id,
  taskName,
  isCompleted,
  onChecked,
  onDeleteTask,
  onEditTask,
}: TaskItemProps) {
  console.log("TaskItem GOT RENDERED");
  const [isEdited, setIsEdited] = useState(false);
  const [newTaskName, setNewTaskName] = useState(taskName);

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputTaskName = event.currentTarget.value;
    setNewTaskName(inputTaskName);
  };

  const handleToggleEdit = () => {
    setNewTaskName(taskName);
    setIsEdited((isEdited) => !isEdited);
  };

  const handleSaveNewTask = () => {
    if (newTaskName.trim().length <= 0) {
      alert("New Task Name, can not be empty!");
      return;
    }

    onEditTask(id, newTaskName);
    handleToggleEdit();
  };

  const handleChecked = useCallback(() => {
    onChecked(id);
  }, [onChecked, id]);

  const handleDeleteTask = useCallback(() => {
    onDeleteTask(id);
  }, [onDeleteTask, id]);

  return (
    <div
      className={cn(
        "group p-4.5 flex items-center gap-3 max-w-140 border border-border rounded-lg",
        isCompleted && "line-through bg-surface",
      )}
    >
      <Checkbox onChange={handleChecked} isCompleted={isCompleted} />
      {isEdited ? (
        <input
          type="text"
          className="py-1 px-2 grow rounded-sm border border-accent"
          value={newTaskName}
          onChange={handleOnChange}
        />
      ) : (
        <p className="grow text-base font-medium text-ink whitespace-nowrap overflow-hidden text-ellipsis">
          {taskName}
        </p>
      )}
      <div className="flex grow-0 shrink-0 justify-between items-center opacity-0 gap-3 group-hover:opacity-100 group-focus-within:opacity-100">
        <Button
          className="flex justify-center items-center"
          onClick={isEdited ? handleSaveNewTask : handleToggleEdit}
        >
          <img
            src={isEdited ? iconSave : iconEdit}
            alt={isEdited ? "Icon Save" : "Icon Edit"}
          />
        </Button>
        <Button
          className="flex justify-center items-center"
          onClick={isEdited ? handleToggleEdit : handleDeleteTask }
        >
          <img
            src={isEdited ? iconCancel : iconDelete}
            alt={isEdited ? "Icon Cancel" : "Icon Delete"}
          />
        </Button>
      </div>
    </div>
  );
});

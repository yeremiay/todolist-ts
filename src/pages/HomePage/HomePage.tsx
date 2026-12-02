import { useState } from "react";

import iconTask from "@/assets/images/icon-task.svg";
import iconActive from "@/assets/images/icon-active.svg";
import iconCompleted from "@/assets/images/icon-done.svg";
import iconEmpty from "@/assets/images/icon-empty.svg";

import { SegmentedControl } from "../../components/SegmentedControl";
import { Status } from "./constant";
import { TodoIsland } from "./components/TodoIsland";
import { StatWidget } from "./components/StatWidget";
import { Panel } from "../../components/Panel";
import { InputControl } from "./components/InputControl";
import { cn } from "../../lib/utils";
import { Task } from "../../model/Task";
import { TaskItem } from "./components/TaskItem";

const PANEL_BODY_HEIGHT = "h-83.75";

const TASK_STATUS_NAME = {
  [Status.ALL]: "All",
  [Status.ACTIVE]: "Active",
  [Status.COMPLETED]: "Completed",
};

const statuses = [
  TASK_STATUS_NAME[Status.ALL],
  TASK_STATUS_NAME[Status.ACTIVE],
  TASK_STATUS_NAME[Status.COMPLETED],
];

export function HomePage() {
  console.log("HomePage GOT RENDERED");
  const [selectedSegment, setSelectedSegment] = useState(Number(Status.ALL));
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleOnSelectSegment = (index: number) => {
    setSelectedSegment(index);
  };

  const getTaskByStatus = () => {
    const allTasks = tasks.length;
    const activeTask = tasks.filter((task) => !task.isCompleted).length;

    const completedTask = allTasks - activeTask;

    return {
      [Status.ALL]: allTasks,
      [Status.ACTIVE]: activeTask,
      [Status.COMPLETED]: completedTask,
    };
  };

  const getVisibleTask = () => {
    switch (selectedSegment) {
      case Status.ALL:
        return tasks;
      case Status.ACTIVE:
        return tasks.filter((task) => !task.isCompleted);
      case Status.COMPLETED:
        return tasks.filter((task) => task.isCompleted);
      default:
        return tasks;
    }
  };

  const handleChangeOnInputControl = (value: string) => {
    setInputValue(value);
  };

  const handleAddOnInputControl = () => {
    const currentInputValue = inputValue;

    if (currentInputValue.trim().length <= 0) {
      alert("Task Name can not be Empty!");
      return;
    }

    const newTask = new Task(currentInputValue);

    setInputValue("");
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const handleCheckboxCheck = (targetId: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === targetId) {
          return { ...task, isCompleted: !task.isCompleted };
        }

        return task;
      }),
    );
  };

  const handleEditedTaskOnTaskitem = (
    targetId: number,
    newTaskName: string,
  ) => {
    setTasks((prevState) =>
      prevState.map((task) => {
        if (task.id === targetId) {
          return { ...task, name: newTaskName };
        }

        return task;
      }),
    );
  };

  const handleDeleteOnTaskItem = (targetId: number) => {
    setTasks((prevState) => prevState.filter((task) => task.id !== targetId));
  };

  const counts = getTaskByStatus();

  return (
    <div className="flex justify-center items-center min-h-screen bg-canvas">
      <TodoIsland
        header={
          <div className="px-4 pt-4">
            <h2 className="mb-4.5 text-ink text-[1.5rem] font-semibold">
              Todolist
            </h2>
            <div className="mb-2.5 flex items-center gap-1.5">
              <StatWidget
                color="purple"
                image={iconTask}
                alt="Icon Task"
                label="Task"
                value={counts[Status.ALL]}
                className="flex-1"
              />
              <StatWidget
                color="blue"
                image={iconActive}
                alt="Icon Active"
                label="Active"
                value={counts[Status.ACTIVE]}
                className="flex-1"
              />
              <StatWidget
                color="green"
                image={iconCompleted}
                alt="Icon Completed"
                label="Completed"
                value={counts[Status.COMPLETED]}
                className="flex-1"
              />
            </div>
            <InputControl
              className="py-2.5"
              value={inputValue}
              onAdd={handleAddOnInputControl}
              onChangeValue={handleChangeOnInputControl}
            />
          </div>
        }
        body={
          <div className="px-1.5 pb-1.5">
            <Panel
              header={
                <SegmentedControl
                  segments={statuses}
                  selectedSegment={selectedSegment}
                  onSelectSegment={handleOnSelectSegment}
                />
              }
              body={
                tasks.length > 0 ? (
                  <div
                    className={cn(
                      "flex flex-col gap-2.5 overflow-y-scroll",
                      PANEL_BODY_HEIGHT,
                    )}
                  >
                    {getVisibleTask().map(({ id, name, isCompleted }) => {
                      return (
                        <TaskItem
                          key={id}
                          taskName={name}
                          isCompleted={isCompleted}
                          onChecked={() => handleCheckboxCheck(id)}
                          onDeleteTask={() => handleDeleteOnTaskItem(id)}
                          onEditTask={(newTaskName) =>
                            handleEditedTaskOnTaskitem(id, newTaskName)
                          }
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className={cn(
                      "flex flex-col gap-2.5 justify-center items-center",
                      PANEL_BODY_HEIGHT,
                    )}
                  >
                    <div className="flex flex-col justify-center items-center gap-4.5 max-w-50">
                      <img
                        className="p-3 rounded-lg bg-surface"
                        src={iconEmpty}
                        alt="Icon No Task"
                      />
                      <div className="flex flex-col gap-1.5 text-center">
                        <h3 className="text-[16px] font-semibold text-ink">
                          No tasks yet
                        </h3>
                        <p className="text-[14px] font-normal text-muted">
                          Add your first task above to get started. Stay
                          productive!
                        </p>
                      </div>
                    </div>
                  </div>
                )
              }
            />
          </div>
        }
      />
    </div>
  );
}

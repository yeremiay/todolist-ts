import { useCallback, useMemo, useState } from "react";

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
import { TaskItem } from "./components/TaskItem";
import { useTasks } from "../../hooks/useTasks";
import { Task } from "../../model/Task";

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
  const { tasks, counts, addTask, toggleTask, editTask, deleteTask } = useTasks();

  const handleOnSelectSegment = useCallback(
    (index: number) => {
      setSelectedSegment(index);
    },
    [],
  );

  const tasksByStatus = useMemo(() => {
    return tasks.reduce<Record<number, Task[]>>(
      (acc, task) => {
        acc[Status.ALL].push(task);

        if (task.isCompleted) {
          acc[Status.COMPLETED].push(task);
        } else {
          acc[Status.ACTIVE].push(task);
        }

        return acc;
      },
      { [Status.ALL]: [], [Status.ACTIVE]: [], [Status.COMPLETED]: [] },
    );
  }, [tasks]);

  const visibleTask = tasksByStatus[selectedSegment];
  const hasTasks = tasksByStatus[Status.ALL].length > 0;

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
            <InputControl className="py-2.5" onAdd={addTask} />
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
                hasTasks ? (
                  <div
                    className={cn(
                      "flex flex-col gap-2.5 overflow-y-scroll",
                      PANEL_BODY_HEIGHT,
                    )}
                  >
                    {visibleTask.map(({ id, name, isCompleted }) => {
                      return (
                        <TaskItem
                          key={id}
                          id={id}
                          taskName={name}
                          isCompleted={isCompleted}
                          onChecked={toggleTask}
                          onDeleteTask={deleteTask}
                          onEditTask={editTask}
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

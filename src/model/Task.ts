export interface TaskConstructor {
  name: string;
  isCompleted?: boolean;
}

export class Task {
  public readonly id: number = Date.now();
  public name: string;
  public isCompleted: boolean;

  constructor({name, isCompleted = false}: TaskConstructor) {
    this.name = name;
    this.isCompleted = isCompleted;
  }
};

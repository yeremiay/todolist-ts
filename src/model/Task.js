export class Task {
  constructor(name, isCompleted = false) {
    this.id = Date.now();
    this.name = name;
    this.isCompleted = isCompleted;
  }
};

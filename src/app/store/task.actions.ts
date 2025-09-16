import { TaskStatus } from '../tasks/task.model';

export class AddTask {
  static readonly type = '[Task] Add Task';
  constructor(public title: string, public description: string) {}
}

export class UpdateTaskStatus {
  static readonly type = '[Task] Update Task Status';
  constructor(public taskId: string, public newStatus: TaskStatus) {}
}

export class GetTasks {
  static readonly type = '[Task] Get Tasks';
}

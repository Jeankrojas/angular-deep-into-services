import { Injectable } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { Task } from '../tasks/task.model';
import { AddTask, GetTasks, UpdateTaskStatus } from './task.actions';
import { LoggingService } from '../logging.service';
import { patch, append, updateItem } from '@ngxs/store/operators';

export interface TaskStateModel {
  tasks: Task[];
}

@State<TaskStateModel>({
  name: 'tasks',
  defaults: {
    tasks: [],
  },
})
@Injectable()
export class TaskState {
  constructor(private loggingService: LoggingService) {}

  @Selector()
  static getTasks(state: TaskStateModel) {
    return state.tasks;
  }

  @Selector()
  static getTaskById(state: TaskStateModel) {
    return (id: string) => state.tasks.find((task) => task.id === id);
  }

  @Action(GetTasks)
  getTasks(ctx: StateContext<TaskStateModel>) {
    return ctx.getState().tasks;
  }

  @Action(AddTask)
  addTask(ctx: StateContext<TaskStateModel>, action: AddTask) {
    const newTask: Task = {
      id: Math.random().toString(),
      title: action.title,
      description: action.description,
      status: 'OPEN',
    };

    ctx.setState(
      patch<TaskStateModel>({
        tasks: append([newTask]),
      })
    );

    this.loggingService.log('ADDED TASK WITH TITLE: ' + action.title);
  }

  @Action(UpdateTaskStatus)
  updateTaskStatus(
    ctx: StateContext<TaskStateModel>,
    action: UpdateTaskStatus
  ) {
    ctx.setState(
      patch<TaskStateModel>({
        tasks: updateItem<Task>(
          (task) => task?.id === action.taskId,
          patch({ status: action.newStatus })
        ),
      })
    );

    this.loggingService.log('CHANGE TASK STATUS TO: ' + action.newStatus);
  }
}

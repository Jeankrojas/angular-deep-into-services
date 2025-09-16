import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Select } from '@ngxs/store';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

import { TaskItemComponent } from './task-item/task-item.component';
import {
  TASK_STATUS_OPTIONS,
  taskStatusOptionsProvider,
  Task,
} from '../task.model';
import { TaskState } from '../../store/task.state';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent, AsyncPipe],
  providers: [taskStatusOptionsProvider],
})
export class TasksListComponent {
  private selectedFilter$ = new BehaviorSubject<string>('all');

  @Select(TaskState.getTasks) allTasks$!: Observable<Task[]>;
  taskStatusOptions = inject(TASK_STATUS_OPTIONS);

  filteredTasks$ = combineLatest([this.allTasks$, this.selectedFilter$]).pipe(
    map(([tasks, filter]) => {
      switch (filter) {
        case 'all':
          return tasks;
        case 'open':
          return tasks.filter((task) => task.status === 'OPEN');
        case 'in-progress':
          return tasks.filter((task) => task.status === 'IN_PROGRESS');
        case 'done':
          return tasks.filter((task) => task.status === 'DONE');
        default:
          return tasks;
      }
    })
  );

  onChangeTasksFilter(filter: string) {
    this.selectedFilter$.next(filter);
  }
}

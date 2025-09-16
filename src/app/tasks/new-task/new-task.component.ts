import { Component, ElementRef, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngxs/store';
import { AddTask } from '../../store/task.actions';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  private formEl = viewChild<ElementRef<HTMLFormElement>>('form');

  constructor(private store: Store) {}

  onAddTask(title: string, description: string) {
    this.store.dispatch(new AddTask(title, description));
    this.formEl()?.nativeElement.reset();
  }
}

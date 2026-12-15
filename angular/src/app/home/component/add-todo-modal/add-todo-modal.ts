import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-add-todo-modal',
  styleUrl: './add-todo-modal.scss',
  templateUrl: './add-todo-modal.html',
})
export class AddTodoModal {
  close = output<void>();
  todoAdded = output<{ title: string; description: string }>();

  title = signal('');
  description = signal('');

  onSubmit() {
    if (!this.title().trim()) return;
    console.log('submit:', this.title());
    console.log('Description:', this.description());
    this.todoAdded.emit({ title: this.title(), description: this.description() });
    this.close.emit();
  }
}

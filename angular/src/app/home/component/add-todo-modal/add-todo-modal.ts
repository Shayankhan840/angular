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
  todoAdded = output<{ title: string; content: string }>();

  title = signal('');
  content = signal('');
  setError = signal<boolean>(false);

  onSubmit() {
    if (!this.title().trim()) {
      this.setError.set(true);
      return;
    }
    console.log('submit:', this.title());
    console.log('Content:', this.content());
    this.todoAdded.emit({ title: this.title(), content: this.content() });
    this.close.emit();
  }
  onEdit() {
    if (!this.title().trim()) {
      this.setError.set(true);
      return;
    }
    console.log('submit:', this.title());
    console.log('Content:', this.content());
  }
  
}

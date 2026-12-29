import { Component, Input, output, signal, Injectable, SimpleChanges, ViewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-add-todo-modal',
  styleUrl: './add-todo-modal.scss',
  templateUrl: './add-todo-modal.html',
})
@Injectable({
  providedIn: 'root',
})
export class AddTodoModal {
  close = output<void>();
  todoAdded = output<{ title: string; content: string }>();
  todoEdit = output<{ id: number; title: string; content: string }>();

  @Input() data: AddTodoModalData = { mode: 'ADD' };

  title = signal('');
  content = signal('');
  editingId = signal<number>(this.data.id || 0);
  setError = signal<boolean>(false);

  @ViewChild('titleInput') titleInput!: ElementRef<HTMLInputElement>;

  ngAfterViewInit() {
    this.titleInput.nativeElement.focus();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data) {
      if (this.data.mode === 'UPDATE') {
        this.onEdit();
      }
    }
  }

  onSubmit() {
    if (!this.title().trim()) {
      this.setError.set(true);
      return;
    }

    console.log('submit:', this.title());
    console.log('Content:', this.content());
    console.log('id:', this.editingId());

    if (this.editingId()) {
      this.todoEdit.emit({
        id: this.editingId() || 0,
        title: this.title() || '',
        content: this.content() || '',
      });
    } else {
      this.todoAdded.emit({ title: this.title(), content: this.content() });
    }
    // this.close.emit();
  }

  onEdit() {
    console.log('AddTodoModel: in the on edit  function');
    console.log('mode', this.data.mode);
    console.log('title:', this.data.title);
    console.log('Content:', this.data.content);
    console.log('id', this.data.id);

    this.title.set(this.data.title || '');
    this.content.set(this.data.content || '');
    this.editingId.set(this.data.id || 0);
  }
}

interface AddTodoModalData {
  id?: number;
  title?: string;
  content?: string;
  mode?: 'ADD' | 'UPDATE';
}

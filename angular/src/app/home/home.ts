import { Component, inject, signal, Injectable } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { AddTodoModal } from './component/add-todo-modal/add-todo-modal';
import { HomeService } from './home.service';
// import { AddTodoModal } from './component/add-todo-modal/add-todo-modal';
import { Todo, CreateTodo } from './todo.model';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { PermissonModal } from './component/permisson-modal/permisson-modal';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
// import { PermissionModal } from '../../../src/app/shared/permission-modal/permission-modal';
import { ConfirmationModel } from '../shared/confirmation-model/confirmation-model'
@Component({
  imports: [Navbar, AddTodoModal, ConfirmationModel, FormsModule, ReactiveFormsModule],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
@Injectable({
  providedIn: 'root',
})
export class Home {
  isModalOpen = signal(false);
  isDelModalOpen = signal(false);
  private homeServices = inject(HomeService);
  toastr = inject(ToastrService);
  todos = signal<Todo[]>([]);
  selectedTodoId?: number;
  selectedTodoTitle?: string;
  selectedTodoContent?: string;
  response = signal<{ reason: string, result: boolean }>({ reason: '', result: false, });
  mode: 'ADD' | 'UPDATE' = 'ADD';

  reason?: string;
  result?: boolean;

  search = new FormControl('');

  ngOnInit(): void {
    this.getTodos('');
    this.search.valueChanges.pipe(debounceTime(500), distinctUntilChanged()).subscribe((value) => {
      this.getTodos(value || '');
    });
    console.log('search Value:', this.search);
  }

  openModal() {
    this.mode = 'ADD';
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  closeDelModal(data: any) {
    this.reason = data.reason;
    this.result = data.result;
    console.log("Result:", this.result);
    console.log("Reason:", this.reason);
    this.isDelModalOpen.set(false);
    if (this.result) {
      this.deleteTodo({ id: this.selectedTodoId } as Todo);
    }
  }

  onTodoAdded(todo: { title: string; content: string, id: number }) {
    console.log('Todo added:', todo);
    this.homeServices.createTodo(todo).subscribe({
      next: (createdTodo) => {
        console.log('Todo created:', createdTodo);
        const newTodo: Todo = {
          id: Number(todo.id),
          title: todo.title,
          content: todo.content,
        };
        this.todos.update((todos) => [newTodo, ...todos]);
        this.toastr.success('Todo Added Successfully');
        this.isModalOpen.set(false);
      },
      error: (error) => {
        console.error('Error creating todo:', error);
      },
    });
  }

  updateTodo(todo: Todo) {
    console.log('Todo added:', todo);
    this.homeServices.updateTodo(todo).subscribe({
      next: (updatedTodo) => {
        console.log('todo created:', updatedTodo);
        this.toastr.success('Todo Update Successfully');
        this.isModalOpen.set(false);
        this.getTodos('');
      },
      error: (error) => {
        console.error(`error in creating todos`, error);
      },
    });
  }

  handleDelClick(todo: any) {
    this.selectedTodoId = todo.id;
    console.log('handle del:', this.selectedTodoId);
    this.isDelModalOpen.set(true);
  }

  onUpdate(todo: any) {
    console.log(`Home : ${todo.id}`);
    this.selectedTodoId = todo.id;
    this.selectedTodoTitle = todo.title;
    this.selectedTodoContent = todo.content;
    this.mode = 'UPDATE';

    console.log('onUpdate', this.selectedTodoId);
    console.log('onUpdate', this.selectedTodoTitle);
    console.log('onUpdate', this.selectedTodoContent);

    // this.editModal.onEdit();
    this.isModalOpen.set(true);
  }

  deleteTodo(todo: Todo) {
    // console.log('Todo added:', todo);
    this.homeServices.deleteTodo(todo).subscribe({
      next: () => {
        this.toastr.success('Todo Delete Successfully');
        this.getTodos("");
      },
      error: (error) => {
        console.error(`error in creating todos`, error);
      }
    })
  }

  getTodos(search: string) {
    console.log('home service for getting todos');
    this.homeServices.getTodos(search).subscribe({
      next: (data) => {
        this.todos.set(data);
      },
      error: (err) => {
        console.error('Error fetching todos:', err);
      },
    });
  }
}

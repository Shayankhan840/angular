import { Component, inject, signal, Injectable } from '@angular/core';
import { Navbar } from './component/navbar/navbar';
import { AddTodoModal } from './component/add-todo-modal/add-todo-modal';
import { HomeService } from './home.service';
import { Todo, CreateTodo } from './todo.model';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { PermissonModal } from './component/permisson-modal/permisson-modal';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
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

  private homeServices = inject(HomeService);
  toaster = inject(ToastrService);

  isModalOpen = signal(false);
  isDelModalOpen = signal(false);
  todos = signal<Todo[]>([]);
  response = signal<{ reason: string, result: boolean }>({ reason: '', result: false, });

  selectedTodoId?: number;
  selectedTodoTitle?: string;
  selectedTodoContent?: string;
  reason?: string;
  result?: boolean;
  mode: 'ADD' | 'UPDATE' = 'ADD';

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

  onTodoAdded(todo: { title: string; content: string }) {
    console.log('Todo added:', todo);
    this.homeServices.createTodo(todo).subscribe({
      next: (createdTodoId) => {
        console.log('Todo created:', createdTodoId);
        const newTodo: Todo = {
          id: Number(createdTodoId),
          title: todo.title,
          content: todo.content,
        };
        this.todos.update((todos) => [newTodo, ...todos]);
        this.toaster.success('Todo Added Successfully');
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
        this.toaster.success('Todo Update Successfully');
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
        this.toaster.success('Todo Delete Successfully');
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

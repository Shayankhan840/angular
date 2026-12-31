import { Component, computed, inject, signal, Injectable } from '@angular/core';
import { Navbar } from './component/navbar/navbar';
import { AddTodoModal } from './component/add-todo-modal/add-todo-modal';
import { HomeService } from './home.service';
import { Todo, CreateTodo } from './todo.model';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { PermissonModal } from './component/permisson-modal/permisson-modal';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { RouterLink } from '@angular/router';
import { ConfirmationModel } from '../shared/confirmation-model/confirmation-model'
import { CreditsService } from '../credits/credits.service';

@Component({
  imports: [Navbar, AddTodoModal, ConfirmationModel, FormsModule, ReactiveFormsModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})

@Injectable({
  providedIn: 'root',
})

export class Home {

  private homeServices = inject(HomeService);
  readonly creditsService = inject(CreditsService);
  toaster = inject(ToastrService);

  isModalOpen = signal(false);
  isDelModalOpen = signal(false);
  todos = signal<Todo[]>([]);
  readonly totalTodosCount = signal(0);
  readonly currentPage = signal(1);
  readonly filteredTotal = signal(0);
  readonly pageSize = 5;
  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filteredTotal() / this.pageSize)));
  response = signal<{ reason: string, result: boolean }>({ reason: '', result: false, });

  selectedTodoId?: number;
  selectedTodo: Todo | null = null;
  reason?: string;
  result?: boolean;

  search = new FormControl('');




  ngOnInit(): void {
    this.getTodos('');
    this.search.valueChanges.pipe(debounceTime(500), distinctUntilChanged()).subscribe((value) => {
      this.getTodos(value || '', 1);
    });
    console.log('search Value:', this.search);
  }

  openModal() {
    if (!this.creditsService.canCreateTodo(this.totalTodosCount())) {
      this.toaster.error('Free plan allows up to 10 todos. Upgrade your plan to add more.');
      return;
    }
    this.selectedTodo = null;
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
    if (!this.creditsService.canCreateTodo(this.totalTodosCount())) {
      this.toaster.error('Free plan allows up to 10 todos. Upgrade your plan to add more.');
      return;
    }
    console.log('Todo added:', todo);
    this.homeServices.createTodo(todo).subscribe({
      next: (createdTodoId) => {
        console.log('Todo created:', createdTodoId);
        const newTodo: Todo = {
          id: createdTodoId,
          title: todo.title,
          content: todo.content,
        };
        this.todos.update((todos) => [newTodo, ...todos]);
        this.totalTodosCount.update((count) => count + 1);
        this.toaster.success('Todo Added Successfully');
        this.isModalOpen.set(false);
      },
      error: (error) => {
        console.error('Error creating todo:', error);
      },
    });
  }

  updateTodo(todo: Todo) {
    if (!this.creditsService.canEditTodos()) {
      this.toaster.error('Editing todos is not available on the Free plan.');
      return;
    }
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

  onUpdate(todo: Todo) {
    if (!this.creditsService.canEditTodos()) {
      this.toaster.error('Editing todos is not available on the Free plan.');
      return;
    }
    console.log(`Home : ${todo.id}`);
    this.selectedTodo = todo;

    console.log('onUpdate', this.selectedTodo);

    // this.editModal.onEdit();
    this.isModalOpen.set(true);
  }

  deleteTodo(todo: Todo) {
    // console.log('Todo added:', todo);
    this.homeServices.deleteTodo(todo).subscribe({
      next: () => {
        this.toaster.success('Todo Delete Successfully');
        this.getTodos(this.search.value || '', this.currentPage());
      },
      error: (error) => {
        console.error(`error in creating todos`, error);
      }
    })
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.getTodos(this.search.value || '', this.currentPage() - 1);
    }
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.getTodos(this.search.value || '', this.currentPage() + 1);
    }
  }

  getTodos(search: string, page: number = 1) {
    console.log('home service for getting todos');
    this.homeServices.getTodos(search, page, this.pageSize).subscribe({
      next: (notes) => {
        if (notes.data.length === 0 && page > 1 && notes.totalItems > 0) {
          this.getTodos(search, page - 1);
          return;
        }
        this.currentPage.set(notes.currentPage);
        this.filteredTotal.set(notes.totalItems);
        this.todos.set(notes.data);
        if (!search.trim()) {
          this.totalTodosCount.set(notes.totalItems);
        }
      },
      error: (err) => {
        console.error('Error fetching todos:', err);
      },
    });
  }
}

import { Component, inject, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { AddTodoModal } from './component/add-todo-modal/add-todo-modal';
import { HomeService } from './home.service';
import { Todo, CreateTodo } from './todo.model';

@Component({
  imports: [Navbar, AddTodoModal],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  isModalOpen = signal(false);
  private homeService = inject(HomeService);
  todos = signal<Todo[]>([]);

  ngOnInit(): void {
    this.getTodos();
  }

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onTodoAdded(todo: { title: string; content: string }) {
    console.log('Todo added:', todo);
    this.homeService.createTodos(todo).subscribe({
      next: (createdTodo) => {
        console.log('Todo created:', createdTodo);
        const newTodo: Todo = {
        id: Number(createdTodo),
        title: todo.title,
        content: todo.content,
      };
        this.todos.update((todos) => [newTodo, ...todos ]);
        this.isModalOpen.set(false);
      },
      error: (error) => {
        console.error('Error creating todo:', error);
      },
    });
  }
  getTodos() {
    console.log('home service for getting todos');
    this.homeService.getTodos().subscribe({
      next: (data) => {
        // const todoList = Array.isArray(response.notes.data)
        //   ? response
        //   : (response.todos ?? response.notes.data ?? []);

        // this.todos.set(todoList);
        this.todos.set(data);
      },
      error: (err) => {
        console.error('Error fetching todos:', err);
      },
    });
  }
}

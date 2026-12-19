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
  private homeServices = inject(HomeService);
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
    this.homeServices.createTodo(todo).subscribe({
      next: (createdTodo) => {
        console.log('Todo created:', createdTodo);
        const newTodo: Todo = {
          id: Number(createdTodo),
          title: todo.title,
          content: todo.content,
        };
        this.todos.update((todos) => [newTodo, ...todos]);
        this.isModalOpen.set(false);
      },
      error: (error) => {
        console.error('Error creating todo:', error);
      },
    });
  }
  onUpdateTodo(todo: { id: number; title: string; content: string }) {
    console.log('Todo added:', todo);
    this.homeServices.updateTodo(todo).subscribe({
      next: (updatedTodo) => {
        console.log('todo created:', updatedTodo,)
      },
      error: (error) => {
        console.error(`error in creating todos`, error);
      }
    })
  }
  
  getTodos() {
    console.log('home service for getting todos');
    this.homeServices.getTodos().subscribe({
      next: (data) => {
        this.todos.set(data);
      },
      error: (err) => {
        console.error('Error fetching todos:', err);
      },
    });
  }
}

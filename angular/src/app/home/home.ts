import { Component, inject, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { AddTodoModal } from './component/add-todo-modal/add-todo-modal';
import { HomeService } from './home.service';
import { Todo } from './todo.model';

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

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onTodoAdded(todo: Todo) {
    console.log('Todo added:', todo);
    this.homeService.createTodos(todo).subscribe({
      next: (createdTodo) => {
        console.log('Todo created:', createdTodo);
        this.todos.update((todos) => [...todos, createdTodo]);
      },
      error: (error) => {
        console.error('Error creating todo:', error);
      },
    });
  }
}

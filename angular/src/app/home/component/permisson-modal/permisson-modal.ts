import { Component, inject, Input, output, signal, SimpleChanges } from '@angular/core';
// import HomeService
import { HomeService } from './../../home.service';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { Todo } from './../../todo.model';
import { Home } from '../../home';
@Component({
  imports: [],
  selector: 'app-permisson-modal',
  styleUrl: './permisson-modal.scss',
  templateUrl: './permisson-modal.html',
})
export class PermissonModal {
  close = output<void>();
  deleteId = signal<number>(0);
  homeServices = inject(HomeService);
  toastr = inject(ToastrService);
  home = inject(Home);

  @Input() data: DeleteTodoModalData | undefined;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data) {
      if (this.data.id) {
        this.deleteId.set(this.data.id);
      }
    }
  }

  deleteTodo(id: number) {
    console.log('Delete Todo', id);
    this.homeServices.deleteTodo({ id } as Todo).subscribe({
      next: () => {
        this.toastr.success('Todo Delete Successfully');
        this.home.getTodos('');
        this.close.emit();
      },
      error: (error) => {
        console.error(`error in creating todos`, error);
        this.toastr.error('Todo Not Delete Yet');
        this.close.emit();
      },
    });
  }

  handleCancel() {
    console.log('iam running');
    this.close.emit();
  }
}
interface DeleteTodoModalData {
  id?: number;
}

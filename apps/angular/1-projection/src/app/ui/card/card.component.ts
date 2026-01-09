import { Component, input, output } from '@angular/core';
import { City } from '../../model/city.model';
import { Student } from '../../model/student.model';
import { Teacher } from '../../model/teacher.model';
import { ListItemComponent } from '../list-item/list-item.component';

@Component({
  selector: 'app-card',
  template: `
    <div
      class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4"
      [class]="customClass()">
      <ng-content select="image"></ng-content>

      <section>
        @for (item of list(); track item) {
          <app-list-item [name]="'name' in item ? item.name : item.firstName">
            <button (click)="delete(item.id)">
              <img class="h-5" src="assets/svg/trash.svg" />
            </button>
          </app-list-item>
        }
      </section>

      <ng-content select="add-button"></ng-content>
    </div>
  `,
  imports: [ListItemComponent],
})
export class CardComponent {
  readonly list = input<Student[] | Teacher[] | City[] | null>(null);
  readonly customClass = input('');
  readonly itemDeleted = output<number>();

  protected delete(id: number): void {
    this.itemDeleted.emit(id);
  }
}

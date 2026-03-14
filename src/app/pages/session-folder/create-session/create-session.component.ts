import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ButtonComponent } from '../../../shared/buttons/button/button.component';
import { DataService } from '../../../services/data.service';
import { MatDialogRef } from '@angular/material/dialog';
import { CustomDatePipe } from '../../../pipes/customDate.pipe';

@Component({
  selector: 'app-create-session',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    ButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './create-session.component.html',
  styleUrl: './create-session.component.scss',
  providers: [provideNativeDateAdapter()],
})
export class CreateSessionComponent {
  readonly dataService = inject(DataService);
  readonly dialogRef = inject(MatDialogRef<CreateSessionComponent>);
  private customDatePipe = new CustomDatePipe();

  create(selectedDate: string) {
    if (selectedDate) {
      const stringEuDate: Date = this.customDatePipe.transformToDate(selectedDate);
      this.dataService.addNewSession(stringEuDate);
      this.dialogRef.close({ success: true });
    } else {
      console.error('No date selected');
    }
  }
}

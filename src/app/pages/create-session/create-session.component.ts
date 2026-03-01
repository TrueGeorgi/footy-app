import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ButtonComponent } from '../../shared/buttons/button/button.component';

@Component({
  selector: 'app-create-session',
  imports: [MatFormFieldModule, MatInputModule, MatDatepickerModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './create-session.component.html',
  styleUrl: './create-session.component.scss',
  providers: [provideNativeDateAdapter()],
})
export class CreateSessionComponent {

  create(selectedDate: string | null) {
    
  }
}

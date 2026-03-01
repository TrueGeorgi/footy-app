import { Component, inject } from '@angular/core';
import { ButtonComponent } from '../../shared/buttons/button/button.component';
import { MatDialog } from '@angular/material/dialog';
import { CreateSessionComponent } from '../create-session/create-session.component';

@Component({
  selector: 'app-admin',
  imports: [ButtonComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {

  readonly dialog = inject(MatDialog);

  openDialog(): void {
    const dialogRef = this.dialog.open(CreateSessionComponent);
  }
}

import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { SessionComponent } from '../session/session.component';

@Component({
  selector: 'app-home',
  imports: [MatListModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly dialog = inject(MatDialog);

  openDialog(): void {
    const dialogRef = this.dialog.open(SessionComponent, {
    width: '30rem',
    maxHeight: '80vh',
    autoFocus: false
  });
  }
}

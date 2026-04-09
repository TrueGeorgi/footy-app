import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { LoginDialogComponent } from '../../pages/user/login-dialog/login-dialog.component';

@Component({
  selector: 'app-header',
  imports: [MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: true,
})
export class HeaderComponent {
  readonly router = inject(Router);
  readonly dialog = inject(MatDialog);

  openDialog(path: string) {
    const dialogRef = this.dialog.open(LoginDialogComponent, {
      width: '30rem',
      height: '65vh',
      autoFocus: false,
    });    
  }
}

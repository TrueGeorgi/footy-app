import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { LoginDialogComponent } from '../../pages/user/login-dialog/login-dialog.component';
import { AuthService } from '../../services/auth.service';
import { AsyncPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { ConfirmationDialogComponent } from '../../shared/dialogs/confirmation-dialog/confirmation-dialog.component';
import { FeedbackDialogComponent } from '../../shared/dialogs/feedback-dialog/feedback-dialog.component';

@Component({
  selector: 'app-header',
  imports: [MatIconModule, AsyncPipe, MatButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: true,
})
export class HeaderComponent {
  readonly router = inject(Router);
  readonly dialog = inject(MatDialog);
  readonly authService = inject(AuthService);

  openDialog(path: string) {
    switch (path) {
      case 'login':
        const loginDialogRef = this.dialog.open(LoginDialogComponent, {
          width: '30rem',
          height: '65vh',
          autoFocus: false,
        });
        break;

      case 'profile':
        this.router.navigate(['/profile']);
        break;

      case 'logout':
        const logoutDialogRef = this.dialog.open(ConfirmationDialogComponent, {
          width: '25rem',
          data: {
            title: 'Confirm Logout',
            message: 'Are you sure you want to log out?',
            confirmLabel: 'Logout',
            cancelLabel: 'Cancel',
            warning: true,
          },
        });

        logoutDialogRef.afterClosed().subscribe((result) => {
          if (result) {
            this.authService.logout();
          }
        });
        break;

      // TODO : implement feedback dialog

      // case 'suggest':
      //   this.dialog.open(FeedbackDialogComponent, {
      //     width: '460px',
      //     autoFocus: false,
      //   });
      //   break;
    }
  }
}

import { Component, inject } from '@angular/core';
import { ButtonComponent } from '../../shared/buttons/button/button.component';
import { MatDialog } from '@angular/material/dialog';
import { CreateSessionComponent } from '../session-folder/create-session/create-session.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [ButtonComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  readonly dialog = inject(MatDialog);
  readonly router = inject(Router);

  openDialog(): void {
    const dialogRef = this.dialog.open(CreateSessionComponent);

    dialogRef.afterClosed().subscribe((result) => {
      console.log(result);

      if (result?.success) {
        console.log('Success');

        this.router.navigate(['home']);
      }
    });
  }
}

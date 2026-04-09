import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../../services/auth.service';
import { NgIf } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FirebaseErrorHandlingService } from '../../../services/firebase/firebase-error-handling.service';

@Component({
  selector: 'app-forgot-password',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonModule,
    NgIf,
    MatSnackBarModule,
  ],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent {
  readonly fb = inject(FormBuilder);
  readonly authService = inject(AuthService);
  readonly firebaseErrorHandlingService = inject(FirebaseErrorHandlingService);
  readonly dialogRef = inject(MatDialogRef<ForgotPasswordComponent>);
  readonly snackBar = inject(MatSnackBar);

  submitted = false;
  errorMessage = '';
  isLoading = false;


  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  get email() {
    return this.form.get('email');
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email } = this.form.getRawValue();
    this.isLoading = true;

    this.authService.resetPassword(email!).subscribe({
      next: () => {
        this.snackBar.open('Reset link sent. Check your inbox ✓', 'Close', {
          duration: 5000,
          panelClass: ['snack-success'],
        });
        this.dialogRef.close();
      },
      error: (error) => {

        const errorMessage: string = this.firebaseErrorHandlingService.getAuthErrorMessage(error);

        this.snackBar.open(errorMessage, 'Close', {
          duration: 5000,
          panelClass: ['snack-error'],
        });
      }, complete: () => {
        this.isLoading = false;
      }
    });
  }

  openLogin() {
    this.dialogRef.close('openLogin');
  }
}

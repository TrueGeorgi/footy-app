import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../services/auth.service';
import { NgIf } from '@angular/common';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RegisterComponent } from '../register/register.component';
import { ForgotPasswordComponent } from '../forgot-password/forgot-password.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FirebaseErrorHandlingService } from '../../../services/firebase/firebase-error-handling.service';

@Component({
  selector: 'app-login-dialog',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    ReactiveFormsModule,
    MatButtonModule,
    NgIf,
    MatSnackBarModule,
  ],
  templateUrl: './login-dialog.component.html',
  styleUrl: './login-dialog.component.scss',
})
export class LoginDialogComponent {
  readonly fb = inject(FormBuilder);
  readonly authService = inject(AuthService);
  readonly firebaseErrorHandlingService = inject(FirebaseErrorHandlingService);
  readonly dialog = inject(MatDialog);
  readonly dialogRef = inject(MatDialogRef<LoginDialogComponent>);
  readonly snackBar = inject(MatSnackBar);

  hidePassword = true;
  isLoading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
      ],
    ],
  });

  get email() {
    return this.form.get('email');
  }
  get password() {
    return this.form.get('password');
  }

  onSubmit() {
    if (this.form.valid) {
      const { email, password } = this.form.getRawValue();
      this.isLoading = true;

      this.authService.login(email!, password!).subscribe({
        next: (result) => {
          this.snackBar.open('Logged in successfully!', 'Close', {
            duration: 5000,
            panelClass: ['snack-success'],
          });
          this.dialogRef.close();
        },
        error: (error) => {
          const errorMessage: string =
            this.firebaseErrorHandlingService.getAuthErrorMessage(error);

          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['snack-error'],
          });
        },
        complete: () => {
          this.isLoading = false;
        },
      });
    }
  }

  protected loginWithGmail() {
    this.authService.loginWithGoogle().subscribe({
      next: (result) => {
        this.snackBar.open('Logged in with Google ✓', 'Close', {
          duration: 5000,
          panelClass: ['snack-success'],
        });
        this.dialogRef.close();
      },
      error: (error) => {
        const errorMessage: string =
          this.firebaseErrorHandlingService.getAuthErrorMessage(error);

        this.snackBar.open(errorMessage, 'Close', {
          duration: 5000,
          panelClass: ['snack-error'],
        });
      },
    });
  }

  openRegister() {
    this.dialogRef.close();

    const dialogRef = this.dialog.open(RegisterComponent, {
      width: '30rem',
      height: '65vh',
      autoFocus: false,
    });
  }

  openForgotPassword() {
    this.dialogRef.close();
    this.dialog.open(ForgotPasswordComponent, {
      width: '30rem',
      height: '30vh',
      autoFocus: false,
    });
  }
}

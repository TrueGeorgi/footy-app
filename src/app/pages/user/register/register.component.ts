import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../services/auth.service';
import { NgIf } from '@angular/common';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LoginDialogComponent } from '../login-dialog/login-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FirebaseErrorHandlingService } from '../../../services/firebase/firebase-error-handling.service';

function passwordMatchValidator(
  control: AbstractControl,
): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return password && confirm && password !== confirm
    ? { passwordMismatch: true }
    : null;
}

@Component({
  selector: 'app-register',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    ReactiveFormsModule,
    MatButtonModule,
    NgIf,
    MatSnackBarModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  readonly fb = inject(FormBuilder);
  readonly authService = inject(AuthService);
  readonly firebaseErrorHandlingService = inject(FirebaseErrorHandlingService);
  readonly dialog = inject(MatDialog);
  readonly dialogRef = inject(MatDialogRef<RegisterComponent>);
  readonly snackBar = inject(MatSnackBar);

  hidePassword = true;
  hideConfirm = true;
  isLoading = false;

  form = this.fb.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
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

  get displayName() {
    return this.form.get('displayName');
  }
  get email() {
    return this.form.get('email');
  }
  get password() {
    return this.form.get('password');
  }
  get confirmPassword() {
    return this.form.get('confirmPassword');
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.isLoading = true;

    this.authService.register(email!, password!).subscribe({
      next: (result) => {
        this.snackBar.open(
          'Registration successful! You are now logged in.',
          'Close',
          {
            duration: 5000,
            panelClass: ['snack-success'],
          },
        );
        this.dialogRef.close();
      },
      error: (error) => {
        const errorMessage: string =
          this.firebaseErrorHandlingService.getAuthErrorMessage(error);
        this.snackBar.open(errorMessage, 'Close', {
          duration: 5000,
          panelClass: ['snack-error'],
        });
      }, complete: () => {
        this.isLoading = false;
      }
    });
  }

  registerWithGoogle() {
    this.authService.loginWithGoogle().subscribe({
      next: (result) => {
        this.snackBar.open('Registered and logged in with Google ✓', 'Close', {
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

  openLogin() {
    this.dialogRef.close('openLogin');
    this.dialog.open(LoginDialogComponent, {
      width: '30rem',
      height: '65vh',
      autoFocus: false,
    });
  }
}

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
@Component({
  selector: 'app-login-dialog',
  imports: [
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    ReactiveFormsModule,
    MatButtonModule,
    NgIf,
  ],
  templateUrl: './login-dialog.component.html',
  styleUrl: './login-dialog.component.scss',
})
export class LoginDialogComponent {
  readonly fb = inject(FormBuilder);
  readonly authService = inject(AuthService);
  readonly dialog = inject(MatDialog);
  readonly dialogRef = inject(MatDialogRef<LoginDialogComponent>);

  hidePassword = true;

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
    
    this.authService.login(email!, password!).subscribe({
      next: (result) => {
        console.log('Login successful:', result);
        this.dialogRef.close();
      },
    });
  }
}

  protected loginWithGmail() {
    this.authService.loginWithGoogle().subscribe({
      next: (result) => {
        console.log('Login successful:', result);
        this.dialogRef.close();
      },
      error: (error) => {
        console.error('Login failed:', error);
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
    // TODO: open ForgotPasswordDialogComponent
  }
}

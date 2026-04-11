import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { UserService } from '../../../services/user.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent {
  readonly userService = inject(UserService);
  
  displayName = new FormControl('');

  constructor() {
    this.displayName.setValue(this.userService.getUserDisplayName());
  }

  save() {
    const newDisplayName = this.displayName.value;
    if (newDisplayName) {
      this.userService.updateDisplayName(newDisplayName);
    }
  }

  getUserInfo() {
    console.log('Current Display Name:', this.userService.getUserDisplayName());
  }
}

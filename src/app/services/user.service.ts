import { Injectable } from '@angular/core';
import { getAuth, updateProfile } from 'firebase/auth';

export interface AppUser {
  uid: string;
  displayName: string;
  role: 'creator' | 'admin' | 'assistant' | 'player';
  invited: boolean;
  createdAt: any;
}

@Injectable({
  providedIn: 'root',
})

export class UserService {
  userData = getAuth().currentUser;

  constructor() {
  }

  getUserDisplayName(): string | null {
    return this.userData ? this.userData.displayName : null;
  }

  updateDisplayName(newDisplayName: string): void {
      if (this.userData) {
        updateProfile(this.userData, { displayName: newDisplayName })
          .then(() => {
            console.log('Display name updated successfully!');
          })
          .catch((error) => {
            console.error('Error updating display name:', error);
          });
      }
  }

  getUserData() {
    return this.userData;
  }

}

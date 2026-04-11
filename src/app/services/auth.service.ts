import { Injectable } from '@angular/core';
import { auth } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { from, map, Observable } from 'rxjs';

export class User {
  uid: any;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  user$: Observable<User | null>;
  isLoggedIn$: Observable<boolean>;

  constructor() {
    this.user$ = new Observable<User | null>((subscriber) => {
      return onAuthStateChanged(auth, subscriber);
    });

    this.isLoggedIn$ = this.user$.pipe(map((user) => user !== null));
  }

  login(email: string, password: string) {
    return from(signInWithEmailAndPassword(auth, email, password));
  }

  register(email: string, password: string) {
    return from(createUserWithEmailAndPassword(auth, email, password));
  }

  loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    return from(signInWithPopup(auth, provider));
  }

  logout() {
    return from(signOut(auth));
  }

  resetPassword(email: string) {
    return from(sendPasswordResetEmail(auth, email));
  }
}

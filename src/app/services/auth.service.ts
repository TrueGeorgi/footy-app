import { Injectable } from '@angular/core';
import { auth } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { from } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor() {}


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
}

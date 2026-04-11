import { Injectable, signal } from '@angular/core';

export interface Session {
  date: Date;
  startingSize: number;
  waitingListSize: number;
  players: Player[];
  isOpen: boolean
}

export interface Player {
  name: string;
  hasPaid: boolean;
}



@Injectable({
  providedIn: 'root',
})
export class DataService {
  public sessions = signal<Session[]>([]);
  public players = signal<Player[]>([]);

  constructor() {}

  addNewSession(newDate: Date) {
    const newSession: Session = {
      date: newDate,
      startingSize: 12,
      waitingListSize: 5,
      players: [],
      isOpen: true
    };

    this.sessions.update((sessions) => [...sessions, newSession]);
  }
}

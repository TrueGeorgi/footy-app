import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';

interface Player {
  number: number;
  name: string;
  paid: boolean;
}

@Component({
  selector: 'app-session',
  imports: [NgIf, MatIconModule, MatTableModule],
  templateUrl: './session.component.html',
  styleUrl: './session.component.scss'
})
export class SessionComponent {
 displayedColumns: string[] = ['number', 'name', 'paid'];

  // Main 12 players
  mainPlayers: Player[] = [
    { number: 1, name: 'Georgi', paid: true },
    { number: 2, name: 'Bella', paid: false },
    { number: 3, name: 'Anna', paid: true },
    { number: 4, name: 'John', paid: true },
    { number: 5, name: 'Mike', paid: false },
    { number: 6, name: 'Sara', paid: true },
    { number: 7, name: 'Tom', paid: true },
    { number: 8, name: 'Lucy', paid: false },
    { number: 9, name: 'David', paid: true },
    { number: 10, name: 'Emma', paid: false },
    { number: 11, name: 'Liam', paid: true },
    { number: 12, name: 'Olivia', paid: true },
  ];

  mainDataSource = new MatTableDataSource(this.mainPlayers);

  // Waiting list
  waitingPlayers: Player[] = [
    { number: 1, name: 'Noah', paid: false },
    { number: 2, name: 'Sophia', paid: true },
    { number: 3, name: 'Mason', paid: false },
  ];

  waitingDataSource = new MatTableDataSource(this.waitingPlayers);
}

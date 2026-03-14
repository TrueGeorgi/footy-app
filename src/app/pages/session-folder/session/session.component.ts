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
  styleUrl: './session.component.scss',
})
export class SessionComponent {
  displayedColumns: string[] = ['number', 'name', 'paid'];
  // Main players
  mainPlayers: Player[] = [];
  mainDataSource = new MatTableDataSource(this.mainPlayers);
  // Waiting list
  waitingPlayers: Player[] = [];
  waitingDataSource = new MatTableDataSource(this.waitingPlayers);
}

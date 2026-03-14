import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatListModule } from '@angular/material/list';
import { SessionComponent } from '../session-folder/session/session.component';
import { ButtonComponent } from '../../shared/buttons/button/button.component';
import { DataService } from '../../services/data.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [MatListModule, ButtonComponent, DatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  readonly dialog = inject(MatDialog);
  readonly dataService = inject(DataService);

  protected sessions = this.dataService.sessions;

  ngOnInit() {
    this.sessions().sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(SessionComponent, {
      width: '30rem',
      maxHeight: '80vh',
      autoFocus: false,
    });
  }
}

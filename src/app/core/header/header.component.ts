import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import { ButtonComponent } from "../../shared/buttons/button/button.component";

@Component({
  selector: 'app-header',
  imports: [MatIconModule, ButtonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: true,

})
export class HeaderComponent {

}

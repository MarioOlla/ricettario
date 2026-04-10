import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Sidenav } from './layout/sidenav/sidenav';
import { LayoutService } from './layout/layout-service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Sidenav],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ricettario');
  collapsed: boolean = false;

  constructor(private readonly layoutSvc: LayoutService) {
    layoutSvc.collapsed$.subscribe(next => {
      this.collapsed=next;
    })
  }
}

import { Component } from '@angular/core';
import { LayoutService } from '../layout-service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  collapsed: boolean = false;

  constructor(private readonly layoutSvc: LayoutService) {
    layoutSvc.collapsed$.subscribe(next => {
      this.collapsed=next;
    })
  }

  toggle() {
    this.layoutSvc.toggle();
  }
}

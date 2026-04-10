import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RicettaService } from '../ricetta-service';
import { Ricetta } from '../../../models/ricetta';
import { RicettaCard } from '../ricetta-card/ricetta-card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ricetta-list',
  imports: [RicettaCard],
  templateUrl: './ricetta-list.html',
  styleUrl: './ricetta-list.scss',
})
export class RicettaList implements OnInit, AfterViewInit {

  ricette: Ricetta[] = [];

  constructor(
    private readonly ricettaSvc: RicettaService,
    private readonly router: Router
  ) {
    console.log("Costruttore Invocato")
  }

  ngOnInit(): void {
    this.ricettaSvc.getRicettaList().subscribe(res => {
      console.log(res);
      this.ricette = res;
    })
  }

  ngAfterViewInit(): void {
    console.log("La vista è pronta")
  }

  vaiADettaglio(id: number) {
    this.router.navigateByUrl(`ricetta/detail/${id}`);
  }

}

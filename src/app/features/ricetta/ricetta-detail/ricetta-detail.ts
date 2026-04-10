import { Component, OnInit } from '@angular/core';
import { Ingrediente, Ricetta } from '../../../models/ricetta';
import { RicettaService } from '../ricetta-service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TimePipe } from "../../../utilities/time-pipe";

@Component({
  selector: 'app-ricetta-detail',
  imports: [FormsModule, TimePipe],
  templateUrl: './ricetta-detail.html',
  styleUrl: './ricetta-detail.scss',
})
export class RicettaDetail implements OnInit {

  id!: number;
  ricetta!: Ricetta;
  numeroPorzioni: number = 1;

  constructor(
    private readonly ricettaSvc: RicettaService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {

  }

  ngOnInit(): void {
    let param = this.route.snapshot.paramMap.get('id');
    if (param != null && param != undefined && !isNaN(Number(param))) {
      this.id = Number(param);
      console.log(this.id);

      this.ricettaSvc.getRicettaById(this.id).subscribe(res => {
        if (res) {
          this.ricetta = res;
        } else {
          console.error(`Non esiste alcuna ricetta collegata all'id ${this.id}!`);
          this.router.navigateByUrl('error');
        }
      })

    } else {
      console.error("L'id passato non è un numero!");
      this.router.navigateByUrl('error');
    }
    console.log("Componente Inizializzato!", this.ricetta);
  }

  getQuantitaTot(ingrediente: Ingrediente) {
    if (ingrediente.quantitaUnitaria === "qb") {
      return ingrediente.quantitaUnitaria;
    }
    else {
      return ingrediente.quantitaUnitaria * this.numeroPorzioni;
    }
  }

  aumentaNumeroPorzioni() {
    this.numeroPorzioni ++;
  }

  riduciNumeroPorzioni() {
    if((this.numeroPorzioni - 1) > 0){
      this.numeroPorzioni --;
    }
  }
}

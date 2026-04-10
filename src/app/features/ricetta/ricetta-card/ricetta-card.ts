import { Component, Input } from '@angular/core';
import { Ricetta } from '../../../models/ricetta';
import { TimePipe } from "../../../utilities/time-pipe";
import { ListaIngredientiPipe } from "../../../utilities/lista-ingredienti-pipe";
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-ricetta-card',
  imports: [TimePipe, ListaIngredientiPipe, NgStyle],
  templateUrl: './ricetta-card.html',
  styleUrl: './ricetta-card.scss',
})
export class RicettaCard {
  @Input() ricetta!: Ricetta;
}

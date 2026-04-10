import { Pipe, PipeTransform } from '@angular/core';
import { Ingrediente } from '../models/ricetta';

@Pipe({
  name: 'listaIngredienti'
})
export class ListaIngredientiPipe implements PipeTransform {

    transform(value: Ingrediente[] | null | undefined): string {
    if (!value || value.length === 0) {
      return '';
    }

    return value
      .map(i => i.nome)
      .join(', ');
  }

}

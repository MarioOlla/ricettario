import { Injectable } from '@angular/core';
import { Categoria, Difficolta, Ricetta } from '../../models/ricetta';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RicettaService {

  private ricettaList: Ricetta[] = [
    {
      id: 1,
      titolo: "Pasta ar sugo",
      difficolta: Difficolta.Difficile,
      categoria: Categoria.Primi_Piatti,
      tempoDiEsecuzione: 30,
      procedimento: "Mettere a bollire abbondante acqua salata in una pentola. Una volta portata ad ebollizione, cuocere la pasta secondo le indicazioni sul contenitore. In un altra pentola far soffriggere l'aglio finchè non imbiondisce. Aggiungere la passata, sale a sentimento e qualche foglia di basilico.",
      descrizione: "La classica pasta al sugo, veloce, leggera confortante.",
      ingredienti: [
        {
          nome: "pasta",
          quantitaUnitaria: 100,
          unita: "g"
        },
        {
          nome: "passata",
          quantitaUnitaria: 100,
          unita: "ml"
        },
        {
          nome: "aglio",
          quantitaUnitaria: "qb",
          unita: "spicchi"
        },
        {
          nome: "olio",
          quantitaUnitaria: 2,
          unita: "cucchiai"
        },
        {
          nome: "sale",
          quantitaUnitaria: "qb",
          unita: "pizzichi"
        },
        {
          nome: "Basilico",
          quantitaUnitaria: "qb",
          unita: "foglie"
        },
      ]
    },
    {
      id: 2,
      titolo: "Bruschette al pomodoro",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Antipasti,
      tempoDiEsecuzione: 15,
      descrizione: "Antipasto fresco e veloce, perfetto per l'estate.",
      procedimento: "Tagliare il pane e tostarlo. Condire i pomodori a cubetti con olio, sale e basilico. Disporli sul pane caldo.",
      ingredienti: [
        { nome: "pane", quantitaUnitaria: 4, unita: "fette" },
        { nome: "pomodori", quantitaUnitaria: 200, unita: "g" },
        { nome: "olio", quantitaUnitaria: 2, unita: "cucchiai" },
        { nome: "sale", quantitaUnitaria: "qb", unita: "pizzichi" },
        { nome: "basilico", quantitaUnitaria: "qb", unita: "foglie" }
      ]
    },
    {
      id: 3,
      titolo: "Risotto ai funghi",
      difficolta: Difficolta.Intermedia,
      categoria: Categoria.Primi_Piatti,
      tempoDiEsecuzione: 40,
      descrizione: "Risotto cremoso dal sapore intenso di funghi.",
      procedimento: "Soffriggere cipolla e funghi. Aggiungere il riso e tostare. Cuocere con brodo caldo e mantecare con burro e parmigiano.",
      ingredienti: [
        { nome: "riso", quantitaUnitaria: 80, unita: "g" },
        { nome: "funghi", quantitaUnitaria: 150, unita: "g" },
        { nome: "cipolla", quantitaUnitaria: 0.5, unita: null },
        { nome: "brodo", quantitaUnitaria: 500, unita: "ml" },
        { nome: "burro", quantitaUnitaria: 20, unita: "g" }
      ]
    },
    {
      id: 4,
      titolo: "Pollo al forno",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Secondi_Piatti,
      tempoDiEsecuzione: 60,
      descrizione: "Pollo croccante fuori e morbido dentro.",
      procedimento: "Condire il pollo con olio, sale e spezie. Cuocere in forno a 180°C per 50 minuti.",
      ingredienti: [
        { nome: "pollo", quantitaUnitaria: 500, unita: "g" },
        { nome: "olio", quantitaUnitaria: 3, unita: "cucchiai" },
        { nome: "sale", quantitaUnitaria: "qb", unita: "pizzichi" },
        { nome: "rosmarino", quantitaUnitaria: "qb", unita: "rametti" }
      ]
    },
    {
      id: 5,
      titolo: "Patate al forno",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Contorni,
      tempoDiEsecuzione: 45,
      descrizione: "Contorno classico e saporito.",
      procedimento: "Tagliare le patate, condirle e cuocerle in forno fino a doratura.",
      ingredienti: [
        { nome: "patate", quantitaUnitaria: 400, unita: "g" },
        { nome: "olio", quantitaUnitaria: 3, unita: "cucchiai" },
        { nome: "sale", quantitaUnitaria: "qb", unita: "pizzichi" }
      ]
    },
    {
      id: 6,
      titolo: "Tiramisù",
      difficolta: Difficolta.Intermedia,
      categoria: Categoria.Desserts,
      tempoDiEsecuzione: 30,
      descrizione: "Dolce italiano cremoso e irresistibile.",
      procedimento: "Alternare savoiardi imbevuti nel caffè e crema al mascarpone. Riposare in frigo.",
      ingredienti: [
        { nome: "savoiardi", quantitaUnitaria: 200, unita: "g" },
        { nome: "mascarpone", quantitaUnitaria: 250, unita: "g" },
        { nome: "caffè", quantitaUnitaria: 200, unita: "ml" },
        { nome: "zucchero", quantitaUnitaria: 100, unita: "g" }
      ]
    },
    {
      id: 7,
      titolo: "Insalata mista",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Contorni,
      tempoDiEsecuzione: 10,
      descrizione: "Insalata fresca e leggera.",
      procedimento: "Lavare e tagliare le verdure. Condire con olio e sale.",
      ingredienti: [
        { nome: "lattuga", quantitaUnitaria: 100, unita: "g" },
        { nome: "pomodori", quantitaUnitaria: 100, unita: "g" },
        { nome: "olio", quantitaUnitaria: 2, unita: "cucchiai" }
      ]
    },
    {
      id: 8,
      titolo: "Spaghetti aglio e olio",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Primi_Piatti,
      tempoDiEsecuzione: 20,
      descrizione: "Primo semplice ma gustoso.",
      procedimento: "Cuocere la pasta. Soffriggere aglio e olio, unire la pasta e mescolare.",
      ingredienti: [
        { nome: "spaghetti", quantitaUnitaria: 100, unita: "g" },
        { nome: "aglio", quantitaUnitaria: 2, unita: "spicchi" },
        { nome: "olio", quantitaUnitaria: 3, unita: "cucchiai" }
      ]
    },
    {
      id: 9,
      titolo: "Frittata",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Secondi_Piatti,
      tempoDiEsecuzione: 15,
      descrizione: "Secondo veloce e nutriente.",
      procedimento: "Sbattere le uova con sale e cuocere in padella.",
      ingredienti: [
        { nome: "uova", quantitaUnitaria: 3, unita: null },
        { nome: "olio", quantitaUnitaria: 1, unita: "cucchiaio" },
        { nome: "sale", quantitaUnitaria: "qb", unita: "pizzichi" }
      ]
    },
    {
      id: 10,
      titolo: "Pancake",
      difficolta: Difficolta.Intermedia,
      categoria: Categoria.Desserts,
      tempoDiEsecuzione: 20,
      descrizione: "Dolci soffici perfetti per la colazione.",
      procedimento: "Mescolare ingredienti e cuocere in padella antiaderente.",
      ingredienti: [
        { nome: "farina", quantitaUnitaria: 150, unita: "g" },
        { nome: "latte", quantitaUnitaria: 200, unita: "ml" },
        { nome: "uova", quantitaUnitaria: 1, unita: null }
      ]
    },
    {
      id: 11,
      titolo: "Limonata",
      difficolta: Difficolta.Facile,
      categoria: Categoria.Drinks,
      tempoDiEsecuzione: 10,
      descrizione: "Bevanda fresca e dissetante.",
      procedimento: "Spremere i limoni, aggiungere acqua e zucchero.",
      ingredienti: [
        { nome: "limoni", quantitaUnitaria: 3, unita: null },
        { nome: "acqua", quantitaUnitaria: 500, unita: "ml" },
        { nome: "zucchero", quantitaUnitaria: 50, unita: "g" }
      ]
    }
  ]

  getRicettaList(): Observable<Ricetta[]>{
    return of(this.ricettaList);
  }

  getRicettaById(id: number): Observable<Ricetta | undefined>{
    return of(this.ricettaList.find(elem => elem.id === id))
  }
}

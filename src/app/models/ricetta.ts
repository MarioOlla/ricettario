export enum Difficolta{
    Facile = "Facile",
    Intermedia = "Intermedia",
    Difficile = "Difficile"
}

export enum Categoria{
    Antipasti = "Antipasti",
    Primi_Piatti = "Primi Piatti",
    Secondi_Piatti = "Secondi Piatti", 
    Contorni = "Contorni", 
    Desserts = "Desserts", 
    Drinks = "Drinks"
}

export interface Ingrediente{
    nome: string,
    unita: string | null,
    quantitaUnitaria: number | "qb"
}

export interface Ricetta{
    id: number,
    titolo: string,
    difficolta: Difficolta,
    categoria: Categoria,
    tempoDiEsecuzione: number,
    ingredienti: Ingrediente[],
    descrizione: string,
    procedimento: string
}
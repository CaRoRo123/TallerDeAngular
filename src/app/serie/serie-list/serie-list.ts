import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { dataSeries } from './dataSeries';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieList implements OnInit{
    series: Array<Serie> = [];
    selectedSerie: Serie | undefined;
    average: number = 0;
    constructor(){}

    calcularAverage(): void {
        let totalSeasons = 0;
        const numSeries = this.series.length;

        for (const serie of this.series) {
            totalSeasons += serie.seasons;
        }

        this.average = parseFloat((totalSeasons / numSeries).toFixed(2));
    }
    getSeriesList(): Array<Serie> {
      return dataSeries;
  }
    ngOnInit(): void { 
        this.series = this.getSeriesList();
        this.calcularAverage();
       }
    onSelect(serie: Serie): void {
      this.selectedSerie = serie;
    }
}



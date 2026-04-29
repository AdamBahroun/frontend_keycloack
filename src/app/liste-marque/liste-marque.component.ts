import { Component, OnInit } from '@angular/core';
import { Marque } from '../model/marque.model';
import { voitureService } from '../services/voiture.service';
import { CommonModule } from '@angular/common';
import { UpdateMarqueComponent } from '../update-marque/update-marque.component';
import { KeycloakHelperService } from '../services/keycloak-helper.service';

@Component({
  selector: 'app-liste-marques',
  standalone: true,
  imports: [CommonModule, UpdateMarqueComponent],
  templateUrl: './liste-marque.component.html',
  styleUrls: ['./liste-marque.component.css']
})
export class ListemarquesComponent implements OnInit {
  marques: Marque[] = [];
  sortedMarques: Marque[] = [];
  updatedmarque: Marque = {"idmarque": 0, "nommarque": ""};
  ajout: boolean = true;
  
  // Variables pour le tri
  sortField: string = 'idmarque';
  sortDirection: string = 'asc';

  constructor(private voitureService: voitureService,public authService: KeycloakHelperService,) { }

  ngOnInit(): void {
    this.chargerMarques();
  }

  MarqueUpdated(marque: Marque) {
    console.log("marque updated event", marque);
    this.voitureService.ajoutermarque(marque).subscribe(() => {
      this.chargerMarques();
      this.resetForm();
    });
  }
  
  chargerMarques() {
    this.voitureService.listeMarque().subscribe(
      marques => {
        this.marques = marques._embedded.marques;
        this.sortedMarques = [...this.marques];
        this.sortMarques();
        console.log("Marques chargées:", this.marques);
      },
      error => {
        console.error("Erreur lors du chargement des marques:", error);
      }
    );
  }
 
  updatemarque(marque: Marque) {
    this.updatedmarque = {...marque};
    this.ajout = false;
  }

  // Méthode pour trier les marques
  sortMarques() {
    if (this.sortedMarques.length === 0) return;

    this.sortedMarques.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (this.sortField) {
        case 'idmarque':
          aValue = a.idmarque;
          bValue = b.idmarque;
          break;
        case 'nommarque':
          aValue = a.nommarque?.toLowerCase();
          bValue = b.nommarque?.toLowerCase();
          break;
        default:
          return 0;
      }

      // Gestion des valeurs nulles ou undefined
      if (aValue == null) aValue = '';
      if (bValue == null) bValue = '';

      let comparison = 0;
      if (aValue > bValue) {
        comparison = 1;
      } else if (aValue < bValue) {
        comparison = -1;
      }

      return this.sortDirection === 'desc' ? comparison * -1 : comparison;
    });
  }

  // Méthode pour changer le champ de tri
  changeSort(field: string) {
    if (this.sortField === field) {
      // Inverser la direction si même champ
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Nouveau champ, direction ascendante par défaut
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.sortMarques();
  }

  // Méthode pour définir la direction du tri
  setSortDirection(direction: string) {
    this.sortDirection = direction;
    this.sortMarques();
  }

  // Méthode pour réinitialiser le tri
  resetSort() {
    this.sortField = 'idmarque';
    this.sortDirection = 'asc';
    this.sortMarques();
  }

  // Méthode pour obtenir le nom lisible du champ de tri
  getSortFieldName(): string {
    const fieldNames: {[key: string]: string} = {
      'idmarque': 'ID',
      'nommarque': 'Nom'
    };
    return fieldNames[this.sortField] || this.sortField;
  }

  // Méthode pour réinitialiser le formulaire
  resetForm() {
    this.updatedmarque = {"idmarque": 0, "nommarque": ""};
    this.ajout = true;
  }
}
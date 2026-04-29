import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';
import { FormsModule } from '@angular/forms';
import { KeycloakHelperService } from '../services/keycloak-helper.service';
//import { SearchFilterPipe } from '../search-filter.pipe';

@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-nom.component.html',
})
export class RechercheParNomComponent implements OnInit {
  voitures: Voiture[] = [];
  marques: Marque[] = [];
  idmarque!: number;
  allvoitures: Voiture[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;

  constructor(private voitureService: voitureService,public authService: KeycloakHelperService,) {}

  ngOnInit(): void {
    this.loadMarques();
    this.loadAllVoitures();
  }

  // Charger toutes les marques
  private loadMarques(): void {
    this.voitureService.listeMarque().subscribe({
      next: (marqueWrapper) => {
        this.marques = marqueWrapper._embedded.marques;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des marques:', err);
      }
    });
  }

  // Charger toutes les voitures
  private loadAllVoitures(): void {
    this.isLoading = true;
    this.voitureService.listevoitures().subscribe({
      next: (data) => {
        this.allvoitures = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des voitures:', err);
        this.isLoading = false;
      }
    });
  }

  // Recherche par marque
  onChange(): void {
    if (this.idmarque) {
      this.isLoading = true;
      this.voitureService.rechercherParMarque(this.idmarque).subscribe({
        next: (data) => {
          this.voitures = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Erreur lors de la recherche par marque:', err);
          this.isLoading = false;
        }
      });
    } else {
      this.voitures = [];
    }
  }

  // Supprimer une voiture
  supprimervoiture(v: Voiture): void {
    let conf = confirm("Etes-vous sûr ?");
    if (conf && v.idVoiture) {
      this.voitureService.supprimervoiture(v.idVoiture).subscribe({
        next: () => {
          // Mettre à jour les listes locales après suppression
          this.allvoitures = this.allvoitures.filter(voit => voit.idVoiture !== v.idVoiture);
          this.voitures = this.voitures.filter(voit => voit.idVoiture !== v.idVoiture);
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression de la voiture');
        }
      });
    }
  }

  // Recherche par nom (côté client)
  onKeyUp(filterText: string): void {
    if (filterText.trim() === '') {
      this.voitures = [];
      return;
    }
    
    // Recherche locale dans les données déjà chargées
    this.voitures = this.allvoitures.filter(item =>
      item.nomVoiture?.toLowerCase().includes(filterText.toLowerCase())
    );
  }

  // Alternative : Recherche par nom côté serveur (décommentez si préféré)
  /*
  onKeyUp(filterText: string): void {
    if (filterText.trim() === '') {
      this.voitures = [];
      return;
    }
    
    this.isLoading = true;
    this.voitureService.rechercherParNom(filterText).subscribe({
      next: (data) => {
        this.voitures = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors de la recherche par nom:', err);
        this.isLoading = false;
      }
    });
  }
  */
}
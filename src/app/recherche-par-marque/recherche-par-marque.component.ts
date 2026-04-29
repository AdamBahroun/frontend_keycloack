import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Marque } from '../model/marque.model';
import { FormsModule } from '@angular/forms';
import { KeycloakHelperService } from '../services/keycloak-helper.service';

@Component({
  selector: 'app-recherche-par-marque',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './recherche-par-marque.component.html',
})
export class RechercheParMarqueComponent implements OnInit {
  voitures: Voiture[] = [];
  marques: Marque[] = [];
  idmarque!: number;
  isLoading: boolean = false;

  constructor(private voitureService: voitureService,public authService: KeycloakHelperService,) {}

  ngOnInit(): void {
    this.loadMarques();
  }

  // Charger les marques depuis l'API
  private loadMarques(): void {
    this.isLoading = true;
    this.voitureService.listeMarque().subscribe({
      next: (marqueWrapper) => {
        // Adaptez cette ligne selon la structure de votre API
        this.marques = marqueWrapper._embedded.marques;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des marques:', err);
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
  supprimervoiture(voit: Voiture): void {
    let conf = confirm("Etes-vous sûr ?");
    if (conf && voit.idVoiture) {
      this.voitureService.supprimervoiture(voit.idVoiture).subscribe({
        next: () => {
          // Mettre à jour la liste locale après suppression
          this.voitures = this.voitures.filter(v => v.idVoiture !== voit.idVoiture);
        },
        error: (err) => {
          console.error('Erreur lors de la suppression:', err);
          alert('Erreur lors de la suppression de la voiture');
        }
      });
    }
  }
}
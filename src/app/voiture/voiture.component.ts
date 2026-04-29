import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { Router, RouterLink } from '@angular/router';
import { KeycloakHelperService } from '../services/keycloak-helper.service';

@Component({
  selector: 'app-Voitures',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './voiture.component.html',
  styleUrl: './voiture.component.css'
})
export class voituresComponent implements OnInit {
  Voitures: Voiture[] = [];
  sortedVoitures: Voiture[] = [];
  sortField: string = 'idVoiture';
  sortDirection: string = 'asc';

  constructor(
    private VoitureService: voitureService,
    public authService: KeycloakHelperService,
    private router: Router
  ) {}

  ngOnInit() { this.chargerVoitures(); }

  chargerVoitures() {
    this.VoitureService.listevoitures().subscribe(prods => {
      this.Voitures = prods;
      this.sortedVoitures = [...this.Voitures];
      this.sortVoitures();
            
    });
  }

  sortVoitures() {
    if (!this.sortedVoitures) return;
    this.sortedVoitures.sort((a, b) => {
      let aValue: any;
      let bValue: any;
      switch (this.sortField) {
        case 'idVoiture':    aValue = a.idVoiture;                   bValue = b.idVoiture;                   break;
        case 'nomVoiture':   aValue = a.nomVoiture?.toLowerCase();   bValue = b.nomVoiture?.toLowerCase();   break;
        case 'prixVoiture':  aValue = a.prixVoiture;                 bValue = b.prixVoiture;                 break;
        case 'dateCreation': aValue = new Date(a.dateCreation!).getTime(); bValue = new Date(b.dateCreation!).getTime(); break;
        case 'nomMarque':    aValue = a.nomMarque?.toLowerCase();    bValue = b.nomMarque?.toLowerCase();    break;
        default: return 0;
      }
      if (aValue == null) aValue = '';
      if (bValue == null) bValue = '';
      const cmp = aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      return this.sortDirection === 'desc' ? cmp * -1 : cmp;
    });
  }

  changeSort(field: string) {
    if (this.sortField === field) this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    else { this.sortField = field; this.sortDirection = 'asc'; }
    this.sortVoitures();
  }

  setSortDirection(direction: string) { this.sortDirection = direction; this.sortVoitures(); }
  resetSort() { this.sortField = 'idVoiture'; this.sortDirection = 'asc'; this.sortVoitures(); }
  getSortFieldName(): string {
    const names: {[k:string]:string} = { idVoiture:'ID', nomVoiture:'Nom', prixVoiture:'Prix', dateCreation:'Date', nomMarque:'Marque' };
    return names[this.sortField] || this.sortField;
  }

  supprimerVoiture(voit: Voiture) {
    if (confirm('Etes-vous sûr ?'))
      this.VoitureService.supprimervoiture(voit.idVoiture!).subscribe(() => this.chargerVoitures());
  }
}
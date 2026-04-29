import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Marque } from '../model/marque.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KeycloakHelperService } from '../services/keycloak-helper.service';

@Component({
  selector: 'app-update-marque',
  imports: [CommonModule,FormsModule],
  templateUrl: './update-marque.component.html'
})
export class UpdateMarqueComponent implements OnInit{

@Input()
marque!: Marque;
@Output() 
  marqueUpdated = new EventEmitter<Marque>();
@Input()
  ajout!:boolean;

constructor(public authService: KeycloakHelperService,){}
ngOnInit(): void {
  console.log("ngOnInit du composant UpdateMarque ",this.marque);
}
savemarque(){
      this.marqueUpdated.emit(this.marque);
      
    }
}

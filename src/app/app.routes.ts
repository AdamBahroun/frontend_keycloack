import { Routes } from '@angular/router';
import { voituresComponent } from './voiture/voiture.component';
import { AddvoituresComponent } from './add-voiture/add-voiture.component';
import { UpdatevoitureComponent } from './update-voiture/update-voiture.component';
import { RechercheParMarqueComponent } from './recherche-par-marque/recherche-par-marque.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { ListemarquesComponent } from './liste-marque/liste-marque.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { canActivateAuthRole } from './guards/auth-role.guard';

export const routes: Routes = [
  { path: 'voitures',           component: voituresComponent,         canActivate: [canActivateAuthRole], data: { role: 'USER' } },
  { path: 'add-voitures',       component: AddvoituresComponent,      canActivate: [canActivateAuthRole], data: { role: 'ADMIN' } },
  { path: 'updatevoiture/:id',  component: UpdatevoitureComponent,    canActivate: [canActivateAuthRole], data: { role: 'ADMIN' } },
  { path: 'rechercheParMarque', component: RechercheParMarqueComponent },
  { path: 'rechercheParNom',    component: RechercheParNomComponent },
  { path: 'listemarque',        component: ListemarquesComponent },
  { path: 'profile',            component: UserProfileComponent },
  { path: 'forbidden',          component: ForbiddenComponent },
  { path: '',                   redirectTo: 'voitures', pathMatch: 'full' }
];

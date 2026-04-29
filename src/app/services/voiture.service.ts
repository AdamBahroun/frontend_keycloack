import { Injectable } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { MarqueWrapper } from '../model/MarqueWrapped.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

export interface VoitureRequestDTO {
    nomVoiture: string;
    prixVoiture: number;
    dateCreation: Date;
    idMarque: number;
}

@Injectable({
    providedIn: 'root'
})
export class voitureService {
    apiURL = 'http://localhost:8090/voiture/api';
    apiURLmarque = 'http://localhost:8090/voiture/marque';

    constructor(private http: HttpClient) {}

    listevoitures(): Observable<Voiture[]> {
        return this.http.get<Voiture[]>(this.apiURL);
    }

    addvoiture(dto: VoitureRequestDTO): Observable<Voiture> {
        return this.http.post<Voiture>(this.apiURL, dto, httpOptions);
    }

    supprimervoiture(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiURL}/${id}`);
    }

    consultervoiture(id: number): Observable<Voiture> {
        return this.http.get<Voiture>(`${this.apiURL}/${id}`);
    }

    updatevoiture(id: number, dto: VoitureRequestDTO): Observable<Voiture> {
        return this.http.put<Voiture>(`${this.apiURL}/${id}`, dto, httpOptions);
    }

    listeMarque(): Observable<MarqueWrapper> {
        return this.http.get<MarqueWrapper>(`${this.apiURLmarque}?page=0&size=1000`);
    }

    rechercherParMarque(idmarque: number): Observable<Voiture[]> {
        return this.http.get<Voiture[]>(`${this.apiURL}/marque/${idmarque}`);
    }

    rechercherParNom(nom: string): Observable<Voiture[]> {
        return this.http.get<Voiture[]>(`${this.apiURL}/voitsByName/${nom}`);
    }

    ajoutermarque(marque: Marque): Observable<Marque> {
        if (marque.idmarque === 0) marque.idmarque = null as any;
        return this.http.post<Marque>(this.apiURLmarque, marque, httpOptions);
    }
}
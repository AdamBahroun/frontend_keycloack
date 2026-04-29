import { Component, OnInit } from '@angular/core';
import { AbstractControl, ValidationErrors, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { ActivatedRoute, Router } from '@angular/router';
import { voitureService, VoitureRequestDTO } from '../services/voiture.service';
import { CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';

@Component({
    selector: 'app-update-Voiture',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule],
    templateUrl: './update-Voiture.component.html',
})
export class UpdatevoitureComponent implements OnInit {
    currentVoiture = new Voiture();
    marques!: Marque[];
    message: string = '';
    myForm!: FormGroup;
    isLoading: boolean = false;

    constructor(
        private activatedRoute: ActivatedRoute,
        private router: Router,
        private voitureService: voitureService,
        private formBuilder: FormBuilder
    ) {}

    ngOnInit(): void {
        this.initializeForm();
        this.loadMarques();
        this.loadVoiture();
    }

    private loadMarques(): void {
        this.voitureService.listeMarque().subscribe({
            next: (w) => {
                this.marques = w._embedded.marques;
                this.marques.sort((a, b) => a.nommarque.localeCompare(b.nommarque));
            },
            error: () => { this.message = 'Erreur chargement marques'; }
        });
    }

    private loadVoiture(): void {
        const id = this.activatedRoute.snapshot.params['id'];
        this.voitureService.consultervoiture(id).subscribe({
            next: (voiture) => {
                this.currentVoiture = voiture;
                this.initializeForm();
            },
            error: () => { this.message = 'Erreur chargement voiture'; }
        });
    }

    private initializeForm(): void {
        this.myForm = this.formBuilder.group({
            idVoiture:    [{ value: this.currentVoiture.idVoiture, disabled: true }],
            nomVoiture:   [this.currentVoiture.nomVoiture,   [Validators.required, Validators.pattern(/^[A-Za-z0-9\s-]+$/), Validators.minLength(2), Validators.maxLength(30)]],
            prixVoiture:  [this.currentVoiture.prixVoiture,  [Validators.required, Validators.min(1000), Validators.max(1000000)]],
            dateCreation: [this.formatDateForInput(this.currentVoiture.dateCreation), [Validators.required, this.validateDateNotFuture]],
            idMarque:     [this.currentVoiture.idMarque || '', [Validators.required]]
        });
    }

    private formatDateForInput(date: Date | undefined): string {
        if (!date) return '';
        const d = new Date(date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    validateDateNotFuture(control: AbstractControl): ValidationErrors | null {
        const d = new Date(control.value);
        if (isNaN(d.getTime())) return null;
        return d > new Date() ? { futureDate: true } : null;
    }

    updateVoiture(): void {
        if (this.myForm.valid) {
            this.isLoading = true;
            const v = this.myForm.value;
            const dto: VoitureRequestDTO = {
                nomVoiture:   v.nomVoiture,
                prixVoiture:  v.prixVoiture,
                dateCreation: new Date(v.dateCreation),
                idMarque:     v.idMarque
            };
            this.voitureService.updatevoiture(this.currentVoiture.idVoiture!, dto).subscribe({
                next: () => { this.isLoading = false; this.router.navigate(['voitures']); },
                error: () => { this.message = 'Erreur mise a jour'; this.isLoading = false; }
            });
        } else {
            this.message = 'Formulaire invalide.';
            Object.keys(this.myForm.controls).forEach(k => this.myForm.get(k)?.markAsTouched());
        }
    }
}
import { Component, OnInit } from '@angular/core';
import { AbstractControl, ValidationErrors, FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { voitureService, VoitureRequestDTO } from '../services/voiture.service';
import { Router } from '@angular/router';
import { Marque } from '../model/marque.model';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-add-voiture',
    imports: [FormsModule, CommonModule, ReactiveFormsModule],
    templateUrl: './add-voiture.component.html',
})
export class AddvoituresComponent implements OnInit {
    marques!: Marque[];
    message: string = '';
    myForm!: FormGroup;
    isLoading: boolean = false;

    constructor(
        private voitureService: voitureService,
        private router: Router,
        private formBuilder: FormBuilder
    ) {}

    ngOnInit(): void {
        this.loadMarques();
        this.initializeForm();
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

    private initializeForm(): void {
        this.myForm = this.formBuilder.group({
            nomVoiture:   ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s-]+$/), Validators.minLength(2), Validators.maxLength(30)]],
            prixVoiture:  ['', [Validators.required, Validators.min(100), Validators.max(1000000)]],
            dateCreation: ['', [Validators.required, this.validateDateNotFuture]],
            idMarque:     ['', [Validators.required]]
        });
    }

    validateDateNotFuture(control: AbstractControl): ValidationErrors | null {
        const d = new Date(control.value);
        if (isNaN(d.getTime())) return null;
        return d > new Date() ? { futureDate: true } : null;
    }

    addvoiture(): void {
        if (this.myForm.valid) {
            this.isLoading = true;
            const v = this.myForm.value;
            const dto: VoitureRequestDTO = {
                nomVoiture:   v.nomVoiture,
                prixVoiture:  v.prixVoiture,
                dateCreation: new Date(v.dateCreation),
                idMarque:     v.idMarque
            };
            this.voitureService.addvoiture(dto).subscribe({
                next: () => { this.router.navigate(['voitures']); this.isLoading = false; },
                error: () => { this.message = "Erreur lors de l'ajout"; this.isLoading = false; }
            });
        } else {
            this.message = 'Formulaire invalide.';
            Object.keys(this.myForm.controls).forEach(k => this.myForm.get(k)?.markAsTouched());
        }
    }

    resetForm(): void { this.myForm.reset(); this.message = ''; }
}
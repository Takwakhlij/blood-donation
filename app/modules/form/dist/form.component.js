"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
exports.__esModule = true;
exports.FormComponent = void 0;
var core_1 = require("@angular/core");
var forms_1 = require("@angular/forms");
var common_1 = require("@angular/common");
var forms_2 = require("@angular/forms");
var FormComponent = /** @class */ (function () {
    function FormComponent(fb) {
        this.fb = fb;
    }
    FormComponent.prototype.ngOnInit = function () {
        this.registerForm = this.fb.group({
            civilite: ['', forms_1.Validators.required],
            nom: ['', forms_1.Validators.required],
            prenom: ['', forms_1.Validators.required],
            telephone: ['', [forms_1.Validators.required, forms_1.Validators.pattern(/^[0-9]{8}$/)]],
            naissance: ['', forms_1.Validators.required],
            cin: ['', [forms_1.Validators.required, forms_1.Validators.pattern(/^[0-9A-Za-z]{8,10}$/)]],
            adresse: ['', forms_1.Validators.required],
            ville: ['', forms_1.Validators.required],
            codePostal: ['', [forms_1.Validators.required, forms_1.Validators.pattern(/^[0-9]{4,5}$/)]],
            donType: ['', forms_1.Validators.required],
            grpAnte: ['', forms_1.Validators.required],
            nbDons: ['', forms_1.Validators.required],
            dateDernierDon: ['', forms_1.Validators.required],
            raisonDon: [''],
            atcdChir: ['', forms_1.Validators.required],
            hosp: ['', forms_1.Validators.required],
            hospDetail: [''],
            medic: ['', forms_1.Validators.required],
            medicDetail: [''],
            infection: ['', forms_1.Validators.required],
            infectionDetail: [''],
            autresMaladies: ['', forms_1.Validators.required],
            autresDetail: [''],
            vaccinationType: [''],
            vaccinationDate: [''],
            voyage: ['', forms_1.Validators.required],
            paysVoyage: [''],
            dateVoyage: [''],
            tatouage: ['', forms_1.Validators.required],
            dateTatouage: [''],
            partenaires: ['', forms_1.Validators.required],
            toxicomanie: ['', forms_1.Validators.required],
            accouchement: ['', forms_1.Validators.required],
            menstruelle: ['', forms_1.Validators.required],
            allaitement: ['', forms_1.Validators.required],
            avortement: ['', forms_1.Validators.required],
            nbGrossesse: ['', forms_1.Validators.required]
        });
    };
    FormComponent.prototype.onSubmit = function () {
        if (this.registerForm.invalid) {
            this.registerForm.markAllAsTouched();
            return;
        }
        console.log(this.registerForm.value);
    };
    FormComponent = __decorate([
        core_1.Component({
            selector: 'app-form',
            standalone: true,
            templateUrl: './form.component.html',
            styleUrls: ['./form.component.scss'],
            imports: [
                common_1.CommonModule,
                forms_2.ReactiveFormsModule
            ]
        })
    ], FormComponent);
    return FormComponent;
}());
exports.FormComponent = FormComponent;

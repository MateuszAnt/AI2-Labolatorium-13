import {Component, signal, inject, ChangeDetectorRef} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {CommonModule} from '@angular/common';
import {Person} from '../models/person';
import {PersonService} from '../services/person-service';


@Component({
  selector: 'app-details-component',
  imports: [CommonModule, RouterLink],
  templateUrl: './details-component.html',
  styleUrl: './details-component.css',
})
export class DetailsComponent {
  person: Person | null = null;

  constructor(
    private personService: PersonService,
    private route: ActivatedRoute,
    private cdRef: ChangeDetectorRef
  ) {
    const personID = this.route.snapshot.paramMap.get('id');

    if (personID) {
      this.personService.getPersonById(Number(personID)).subscribe(
        (data: Person) => {
          this.person = data;
          console.log(this.person);
          this.cdRef.detectChanges();
        },
        (error) => {
          console.error("Błąd poczas pobierania danych osoby: ", error);
        }
      )
    }
  }
}

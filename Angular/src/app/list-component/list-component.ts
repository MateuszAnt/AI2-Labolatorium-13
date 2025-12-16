import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {PersonService} from '../services/person-service';
import {Person} from '../models/person';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-list-component',
  imports: [
    RouterLink
  ],
  templateUrl: './list-component.html',
  styleUrl: './list-component.css',
})
export class ListComponent implements OnInit {

  persons: Person[] = [];

  constructor(
    private personService: PersonService,
    private cdRef: ChangeDetectorRef
  ) {}


  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.personService.getPersons().subscribe(
      (data: Person[]) => {
        this.persons = data;
        this.cdRef.detectChanges();
      },
      (error) => {
        console.error("Błąd poczas pobierania danych: ", error);
      }
    );
  }

  deletePerson(id: number): void {
    if (confirm("Czy na pewno chcesz usunąć tą osobę?")) {
      this.personService.deletePerson(id).subscribe(
        () => {
          this.persons = this.persons.filter(person => person.id !== id);
          this.loadPersons();
        },
        (error) => {
          console.error("Błąd poczas usuwania osoby: ", error);
        }
      )
    }
  }

}

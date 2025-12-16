import { Component } from '@angular/core';
import {Person} from '../models/person';
import {PersonService} from '../services/person-service';
import {Router} from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-add-person-component',
  imports: [
    FormsModule
  ],
  templateUrl: './add-person-component.html',
  styleUrl: './add-person-component.css',
})
export class AddPersonComponent {
  person: Person = {
    id: 0,
    firstName: '',
    familyName: '',
    age: 0,
    address: {
      city: '',
      street: '',
      postCode: ''
    }
  };

  constructor(
    private personService: PersonService,
    private router: Router
  ) {}


  save() {
    this.personService.addPerson(this.person).subscribe(
      (response) => {
        console.log('Person added:', response);
        this.router.navigate(['/']);
      },
      (error) => {
        console.error('Error adding person:', error);
      }
    )
  }

}

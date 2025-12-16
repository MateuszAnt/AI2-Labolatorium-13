import { Injectable } from '@angular/core';
import {Person} from '../models/person';
import {HttpClient} from '@angular/common/http';
import {catchError, Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PersonService {

  private storageKey = 'persons';

  private apiUrl = 'http://localhost:53731/api/persons';

  constructor(private http: HttpClient) {}

  addPerson(person: Person): Observable<Person> {
    return this.http.post<Person>(`${this.apiUrl}/add`, person);
  }

  deletePerson(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  getPersons(): Observable<Person[]> {
    return this.http.get<Person[]>(this.apiUrl);
  }

  getPersonById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.apiUrl}/${id}`);
  }






}

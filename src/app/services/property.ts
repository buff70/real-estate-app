import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Property } from '../models/property.model';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {

  private url = 'assets/data/properties.json';

  constructor(private http: HttpClient) {}

  getAllProperties(): Observable<Property[]> {
    return this.http.get<Property[]>(this.url);
  }

  getPropertyById(id: number): Observable<Property | undefined> {
    return this.http.get<Property[]>(this.url).pipe(
      map((properties: Property[]) =>
        properties.find((p: Property) => p.id === id)
      )
    );
  }
}

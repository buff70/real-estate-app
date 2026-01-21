import { Routes } from '@angular/router';
import { PropertyListComponent } from './components/property-list/property-list';
import { PropertyDetailComponent } from './components/property-detail/property-detail';
import { AddPropertyComponent } from './components/add-property/add-property';




export const routes: Routes = [
  { path: '', redirectTo: 'properties', pathMatch: 'full' },
  { path: 'properties', component: PropertyListComponent },
  { path: 'property/:id', component: PropertyDetailComponent },
  { path: 'add-property', component: AddPropertyComponent }
];

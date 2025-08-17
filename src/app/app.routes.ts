import { Routes } from '@angular/router';
import { BusListComponent } from './components/bus-list/bus-list.component';
import { BusDetailsComponent } from './components/bus-details/bus-details.component';
import { ReservationFormComponent } from './components/reservation-form/reservation-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'buses', pathMatch: 'full' },
  { path: 'buses', component: BusListComponent },
  { path: 'buses/:id', component: BusDetailsComponent },
  { path: 'reserve/:busId', component: ReservationFormComponent }
];
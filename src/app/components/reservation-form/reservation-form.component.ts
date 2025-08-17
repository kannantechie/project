import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';
import { BusService } from '../../services/bus.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservation-form.component.html',
  // styleUrls: ['./reservation-form.component.css']
})
export class ReservationFormComponent implements OnInit {
  reservation: any = {
    passengerName: '',
    email: '',
    phone: '',
    numberOfSeats: 1,
    busId: ''
  };

  bus$!: Observable<any>;   // declare, assign later

  constructor(
    private reservationService: ReservationService,
    private busService: BusService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ now route is initialized
    this.reservation.busId = this.route.snapshot.params['busId'];
    this.bus$ = this.busService.getBus(this.reservation.busId);
  }

  onSubmit() {
    this.reservationService.createReservation(this.reservation)
      .subscribe(() => this.router.navigate(['/']));
  }
}

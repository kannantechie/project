import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BusService } from '../../services/bus.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-bus-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bus-details.component.html',
  // styleUrls: ['./bus-details.component.css']
})
export class BusDetailsComponent implements OnInit {
  bus$!: Observable<any>; // declare observable

  constructor(
    private busService: BusService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const busId = this.route.snapshot.params['id'];
    this.bus$ = this.busService.getBus(busId);  // ✅ initialized here
  }

  bookNow() {
    this.router.navigate(['/reserve', this.route.snapshot.params['id']]);
  }
}

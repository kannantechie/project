import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BusService } from '../../services/bus.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-bus-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './bus-list.component.html',
  styleUrls: ['./bus-list.component.css']
})
export class BusListComponent implements OnInit {
  buses$!: Observable<any[]>;  // declare observable

  constructor(private busService: BusService) {}

  ngOnInit(): void {
    this.buses$ = this.busService.getAllBuses();  // ✅ initialized here
  }
}

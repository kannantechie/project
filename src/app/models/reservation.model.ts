import { Bus } from './bus.model';

export interface Reservation {
  passengerName: string;
  email: string;
  phone: string;
  bus: Bus;
  numberOfSeats: number;
}
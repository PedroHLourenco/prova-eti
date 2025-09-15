import { Injectable } from '@nestjs/common';
import { Destination } from './interfaces/destination.interface';

@Injectable()
export class DestinationsService {
  private readonly destinations: Destination[] = [];

  create(destination: Destination) {
    this.destinations.push(destination);
  }

  findAll(): Destination[] {
    return this.destinations;
  }
}
import { Injectable } from '@nestjs/common';
import { Destination } from './interfaces/destination.interface';

@Injectable()
export class DestinationsService {
  private readonly destinations: Destination[] = [];

  // CRUD para destinos
  create(destination: Destination) {
    this.destinations.push(destination);
  }

  findAll(): Destination[] {
    return this.destinations;
  }

  findOne(id: string) {}

  update(id: string, updatedDestination: Destination) {}

  remove(id: string) {}
}

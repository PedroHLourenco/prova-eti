import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Trip } from './trip.entity';
import { Destination } from '../destinations/destination.entity';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';

@Injectable()
export class TripsService {
  constructor(
    @InjectRepository(Trip) private readonly tripRepo: Repository<Trip>,
    @InjectRepository(Destination)
    private readonly destinationRepo: Repository<Destination>,
  ) {}

  async create(data: CreateTripDto): Promise<Trip> {
    const trip = this.tripRepo.create({
      name: data.name,
      startDate: data.startDate,
      endDate: data.endDate,
      price: data.price.toString(),
    });

    const savedTrip = await this.tripRepo.save(trip);

    if (data.destinations && data.destinations.length > 0) {
      const destinations = data.destinations.map((d: any) =>
        this.destinationRepo.create({
          name: d.name,
          trip: savedTrip,
        }),
      );
      await this.destinationRepo.save(destinations);
    }

    return this.findOne(savedTrip.id);
  }

  async findAll(): Promise<Trip[]> {
    return this.tripRepo.find({
      relations: ['destinations'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Trip> {
    const trip = await this.tripRepo.findOne({
      where: { id },
      relations: ['destinations'],
    });
    if (!trip) throw new NotFoundException('Trip not found');
    return trip;
  }

  async update(id: number, data: UpdateTripDto): Promise<Trip> {
    const trip = await this.findOne(id);

    if (data.name !== undefined) trip.name = data.name;
    if (data.startDate !== undefined) trip.startDate = data.startDate;
    if (data.endDate !== undefined) trip.endDate = data.endDate;
    if (data.price !== undefined) trip.price = data.price.toString();

    const savedTrip = await this.tripRepo.save(trip);

    if (data.destinations !== undefined) {
      await this.destinationRepo
        .createQueryBuilder()
        .delete()
        .where('tripId = :id', { id })
        .execute();

      if (data.destinations.length > 0) {
        const destinations = data.destinations.map((d) =>
          this.destinationRepo.create({
            name: d.name,
            trip: savedTrip,
          }),
        );
        await this.destinationRepo.save(destinations);
      }
    }

    return this.findOne(savedTrip.id);
  }

  async remove(id: number): Promise<void> {
    console.log(`[DEBUG] Service: Buscando viagem com ID: ${id}`);
    
    const trip = await this.tripRepo.findOne({
      where: { id },
      relations: ['destinations'],
    });

    if (!trip) {
      console.log(`[DEBUG] Service: Viagem ${id} não encontrada`);
      throw new NotFoundException('Trip not found');
    }

    console.log(`[DEBUG] Service: Viagem ${id} encontrada, removendo...`);
    await this.tripRepo.remove(trip);
    console.log(`[DEBUG] Service: Viagem ${id} removida com sucesso`);
  }

  async addDestination(tripId: number, name: string): Promise<Trip> {
    const trip = await this.findOne(tripId);
    const destination = this.destinationRepo.create({ name, trip });
    await this.destinationRepo.save(destination);
    return await this.findOne(tripId);
  }

  async removeDestination(
    tripId: number,
    destinationId: number,
  ): Promise<Trip> {
    await this.findOne(tripId);
    const toDelete = await this.destinationRepo.findOne({
      where: { id: destinationId },
    });
    if (!toDelete) throw new NotFoundException('Destination not found');
    await this.destinationRepo.remove(toDelete);
    return await this.findOne(tripId);
  }
}

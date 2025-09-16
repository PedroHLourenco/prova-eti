import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Destination } from './destination.entity';
import { Trip } from '../trips/trip.entity';
import { CreateDestinationDto } from './dto/create-destination.dto';
import { UpdateDestinationDto } from './dto/update-destination.dto';

@Injectable()
export class DestinationsService {
  constructor(
    @InjectRepository(Destination)
    private readonly destinationRepo: Repository<Destination>,
    @InjectRepository(Trip) private readonly tripRepo: Repository<Trip>,
  ) {}

  async create(data: CreateDestinationDto): Promise<Destination> {
    const trip = await this.tripRepo.findOne({ where: { id: data.tripId } });
    if (!trip) throw new NotFoundException('Trip not found');
    const dest = this.destinationRepo.create({ name: data.name, trip });
    return await this.destinationRepo.save(dest);
  }

  async findAll(): Promise<Destination[]> {
    return this.destinationRepo.find({ relations: ['trip'] });
  }

  async findOne(id: number): Promise<Destination> {
    const dest = await this.destinationRepo.findOne({
      where: { id },
      relations: ['trip'],
    });
    if (!dest) throw new NotFoundException('Destination not found');
    return dest;
  }

  async update(id: number, data: UpdateDestinationDto): Promise<Destination> {
    const dest = await this.findOne(id);
    if (data.name !== undefined) dest.name = data.name;
    if (data.tripId !== undefined) {
      const trip = await this.tripRepo.findOne({ where: { id: data.tripId } });
      if (!trip) throw new NotFoundException('Trip not found');
      dest.trip = trip;
    }
    await this.destinationRepo.save(dest);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.destinationRepo.delete(id);
  }
}

import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { CreateTripDto } from './dto/create-trip.dto';
import { TripsService } from './trips.service';
import { Trip } from './interfaces/trip.interface';

@Controller('trips')
export class TripsController {
  constructor(private tripsService: TripsService) {}

  // CRUD para viagens
  @Post()
  async create(@Body() createTripDto: CreateTripDto) {
    this.tripsService.create(createTripDto);
  }

  @Get()
  async findAll(): Promise<Trip[]> {
    return this.tripsService.findAll();
  }

  @Get(':Id')
  findOne(): string {
    return 'This action returns a specific trip';
  }

  @Put(':Id')
  update(): string {
    return 'This action updates a specific trip';
  }

  @Delete(':Id')
  remove(): string {
    return 'This action removes a specific trip';
  }

  // métodos adicionais para destinos
  @Post(':tripId/destinations/:destinationId')
  async addDestination(
    @Body('tripId') tripId: string,
    @Body('destinationId') destinationId: string,
  ) {
    return this.tripsService.addDestination(tripId, destinationId);
  }

  @Delete(':tripId/destinations/:destinationId')
  async removeDestination(
    @Body('tripId') tripId: string,
    @Body('destinationId') destinationId: string,
  ) {
    return this.tripsService.removeDestination(tripId, destinationId);
  }
}

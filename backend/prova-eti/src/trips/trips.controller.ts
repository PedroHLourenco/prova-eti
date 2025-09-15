import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { CreateTripDto } from './dto/create-trip.dto';
import { TripsService } from './trips.service';
import { Trip } from './interfaces/trip.interface';

@Controller('trips')
export class TripsController {
  constructor(private tripsService: TripsService) {}

  @Post()
  async create(@Body() createTripDto: CreateTripDto) {
    this.tripsService.create(createTripDto);
  }

  @Get()
  async findAll(): Promise<Trip[]> {
    return this.tripsService.findAll();
  }

  @Get(':id')
  findOne(): string {
    return 'This action returns a specific trip';
  }

  @Put(':id')
  update(): string {
    return 'This action updates a specific trip';
  }

  @Delete(':id')
  remove(): string {
    return 'This action removes a specific trip';
  }
}

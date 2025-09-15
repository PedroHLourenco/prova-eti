import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { CreateDestinationDto } from './dto/create-destination.dto';
import { DestinationsService } from './destinations.service';
import { Destination } from './interfaces/destination.interface';

@Controller('destinations')
export class DestinationsController {
  constructor(private destinationsService: DestinationsService) {}

  @Post()
  async create(@Body() createDestinationDto: CreateDestinationDto) {
    this.destinationsService.create(createDestinationDto);
  }

  @Get()
  async findAll(): Promise<Destination[]> {
    return this.destinationsService.findAll();
  }

  @Get(':id')
  findOne(): string {
    return 'This action returns a specific destination';
  }

  @Put(':id')
  update(): string {
    return 'This action updates a specific destination';
  }

  @Delete(':id')
  remove(): string {
    return 'This action removes a specific destination';
  }
}

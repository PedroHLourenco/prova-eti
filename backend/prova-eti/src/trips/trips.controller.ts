import { Controller, Delete, Get, Post, Put } from '@nestjs/common';

@Controller('trips')
export class TripsController {
  @Post()
  create(): string {
    return 'This action adds a new trip';
  }

  @Get()
  findAll(): string {
    return 'This action returns all trips';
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

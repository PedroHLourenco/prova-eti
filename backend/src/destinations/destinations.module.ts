import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Destination } from './destination.entity';
import { Trip } from '../trips/trip.entity';
import { DestinationsService } from './destinations.service';
import { DestinationsController } from './destinations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Destination, Trip])],
  controllers: [DestinationsController],
  providers: [DestinationsService],
})
export class DestinationsModule {}

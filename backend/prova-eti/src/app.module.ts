import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TripsController } from './trips/trips.controller';
import { DestinationsController } from './destinations/destinations.controller';


@Module({
  imports: [],
  controllers: [AppController, TripsController, DestinationsController,],
  providers: [AppService],
})
export class AppModule {}

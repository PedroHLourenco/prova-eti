import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TripsController } from './trips/trips.controller';
import { DestinationsController } from './destinations/destinations.controller';
import { DestinationsService } from './destinations/destinations.service';
import { DestinationsModule } from './destinations/destinations.module';
import { TripsService } from './trips/trips.service';
import { TripsModule } from './trips/trips.module';


@Module({
  imports: [TripsModule, DestinationsModule],
  controllers: [AppController, TripsController, DestinationsController,],
  providers: [AppService, TripsService, DestinationsService],
})
export class AppModule {}

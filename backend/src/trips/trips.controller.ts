import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { TripsService } from './trips.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';

@Controller('trips')
export class TripsController {
  constructor(private readonly service: TripsService) {}

  @Post()
  async create(@Body() body: CreateTripDto) {
    return await this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('test')
  test() {
    console.log('[DEBUG] Test endpoint called');
    return { message: 'API is working', timestamp: new Date().toISOString() };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateTripDto,
  ) {
    try {
      return await this.service.update(id, body);
    } catch (error) {
      throw error;
    }
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    console.log(`[DEBUG] Controller: Recebendo requisição para excluir viagem ID: ${id}`);
    try {
      await this.service.remove(id);
      console.log(`[DEBUG] Controller: Viagem ${id} excluída com sucesso`);
      return { message: 'Trip deleted successfully' };
    } catch (error) {
      console.error(`[DEBUG] Controller: Erro ao excluir viagem ${id}:`, error);
      throw error;
    }
  }

  @Post(':id/destinations')
  addDestination(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { name: string },
  ) {
    return this.service.addDestination(id, body.name);
  }

  @Delete(':id/destinations/:destinationId')
  removeDestination(
    @Param('id', ParseIntPipe) id: number,
    @Param('destinationId', ParseIntPipe) destinationId: number,
  ) {
    return this.service.removeDestination(id, destinationId);
  }
}

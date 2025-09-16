import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Trip } from '../trips/trip.entity';

@Entity({ name: 'destinations' })
export class Destination {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @ManyToOne(() => Trip, (trip) => trip.destinations, { onDelete: 'CASCADE' })
  trip!: Trip;
}

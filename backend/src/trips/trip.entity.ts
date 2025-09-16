import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Destination } from '../destinations/destination.entity';

@Entity({ name: 'trips' })
export class Trip {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'date' })
  startDate!: string;

  @Column({ type: 'date' })
  endDate!: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price!: string;

  @OneToMany(() => Destination, (destination) => destination.trip, {
    cascade: ['insert', 'update', 'remove'],
    eager: true,
  })
  destinations!: Destination[];
}

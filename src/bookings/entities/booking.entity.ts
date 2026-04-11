import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Listing } from '../../listings/entities/listing.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => Listing)
  @JoinColumn({ name: 'listing_id' })
  listing: Listing;

  @Column('tinytext')
  user: string;

  @Column('tinytext')
  arrival: string;

  @Column('tinytext')
  departure: string;

  @Column('boolean', { default: false })
  confirmation: boolean;
}

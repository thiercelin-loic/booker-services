<<<<<<< HEAD
export class Booking {}
=======
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Listings } from "../../listings/entities/listing.entity";

@Entity('bookings')
export class Booking {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @ManyToOne(() => Listings)
    @JoinColumn({ name: 'listing_id' })
    listing: Listings;

    @Column('tinytext')
    user: string;

    @Column('tinytext')
    arrival: string;

    @Column('tinytext')
    departure: string;

    @Column('boolean')
    confirmation: boolean;
}
>>>>>>> feat/booking
